import os
import csv
from datetime import datetime

import joblib
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "random_forest_price_category_model.pkl")
PREDICTIONS_CSV = os.path.join(BASE_DIR, "predictions_database.csv")

model_artifact = None
model = None
label_encoder = None
preprocessing = None


def load_model_artifact():
    """Load the saved Random Forest artifact once when the backend starts."""
    global model_artifact, model, label_encoder, preprocessing

    if not os.path.exists(MODEL_PATH):
        print(f"Model file was not found at: {MODEL_PATH}")
        return False

    model_artifact = joblib.load(MODEL_PATH)
    model = model_artifact["model"]
    label_encoder = model_artifact["label_encoder"]
    preprocessing = model_artifact["preprocessing"]

    print("Random Forest model loaded successfully.")
    print("Model path:", MODEL_PATH)
    print("Feature columns:", preprocessing["feature_columns"])
    return True


def yes_no_to_int(value):
    """Convert frontend Yes/No values to the same 1/0 format used during training."""
    if value is None:
        return 0

    value = str(value).strip().lower()
    if value in ["yes", "y", "true", "1"]:
        return 1
    return 0


def parse_float(value, fallback):
    """Convert numeric frontend input to float. If empty/invalid, use training median."""
    if value is None or value == "":
        return float(fallback)

    try:
        return float(str(value).replace(",", "."))
    except ValueError:
        return float(fallback)


def parse_load_date(value):
    """
    Convert frontend date into the same date features used during training.
    The frontend date input sends YYYY-MM-DD, but this also supports DD/MM/YYYY.
    """
    date = pd.to_datetime(value, errors="coerce", dayfirst=False)

    if pd.isna(date):
        date = pd.Timestamp.today()

    return {
        "Load_Year": int(date.year),
        "Load_Month": int(date.month),
        "Load_DayOfWeek": int(date.dayofweek),
    }


def frequency_encode(column_name, value):
    """Use the frequency maps saved from training. Unknown values become 0.0."""
    frequency_maps = preprocessing.get("frequency_maps", {})
    mapping = frequency_maps.get(column_name, {})

    if value is None:
        return 0.0

    value = str(value).strip()
    return float(mapping.get(value, 0.0))


def prepare_shipment_for_prediction(shipment):
    """Create one model-ready row from one frontend shipment."""
    row = {}

    row["Payweight"] = parse_float(
        shipment.get("payweight"),
        preprocessing.get("payweight_median", 0.0),
    )
    row["ADR"] = yes_no_to_int(shipment.get("adr"))
    row["Express"] = yes_no_to_int(shipment.get("express"))
    row["Thermo"] = yes_no_to_int(shipment.get("thermo"))
    row["Distance"] = parse_float(
        shipment.get("distance"),
        preprocessing.get("distance_median", 0.0),
    )
    row["Intermodal"] = yes_no_to_int(shipment.get("intermodal"))

    row.update(parse_load_date(shipment.get("loadDate")))

    row["Load code_freq"] = frequency_encode("Load code", shipment.get("loadCode"))
    row["Unload code_freq"] = frequency_encode("Unload code", shipment.get("unloadCode"))
    row["Distribution driven by code_freq"] = frequency_encode(
        "Distribution driven by code",
        shipment.get("distributionCode"),
    )

    feature_columns = preprocessing["feature_columns"]
    X = pd.DataFrame([row])

    # Make sure the dataframe has exactly the same columns and order as during training.
    for column in feature_columns:
        if column not in X.columns:
            X[column] = 0

    return X[feature_columns]


def save_prediction_to_csv(shipment, predicted_category, confidence_percentage):
    """Save prediction requests separately from the original client dataset."""
    file_exists = os.path.isfile(PREDICTIONS_CSV)

    with open(PREDICTIONS_CSV, mode="a", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)

        if not file_exists:
            writer.writerow([
                "timestamp",
                "shipment_id",
                "load_date",
                "load_code",
                "unload_code",
                "payweight",
                "distribution_code",
                "crossdock",
                "adr",
                "express",
                "thermo",
                "distance",
                "intermodal",
                "predicted_category",
                "confidence_percentage",
            ])

        writer.writerow([
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            shipment.get("id", ""),
            shipment.get("loadDate", ""),
            shipment.get("loadCode", ""),
            shipment.get("unloadCode", ""),
            shipment.get("payweight", ""),
            shipment.get("distributionCode", ""),
            shipment.get("crossdock", ""),
            shipment.get("adr", ""),
            shipment.get("express", ""),
            shipment.get("thermo", ""),
            shipment.get("distance", ""),
            shipment.get("intermodal", ""),
            predicted_category,
            confidence_percentage,
        ])


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "ok",
        "modelLoaded": model is not None,
        "modelPath": MODEL_PATH,
        "modelType": type(model).__name__ if model is not None else None,
        "targetCategories": label_encoder.classes_.tolist() if label_encoder is not None else [],
    })


@app.route("/api/predict", methods=["POST"])
def predict_category():
    if model is None or label_encoder is None or preprocessing is None:
        return jsonify({
            "status": "error",
            "message": "Model is not loaded. Check if the .pkl file exists in backend/models."
        }), 500

    data = request.get_json(silent=True) or {}
    shipments = data.get("shipments")

    # Also support sending one shipment directly, useful for quick Postman/testing.
    if shipments is None:
        shipments = [data]

    if not isinstance(shipments, list) or len(shipments) == 0:
        return jsonify({
            "status": "error",
            "message": "Please send a non-empty shipments list."
        }), 400

    predictions = []

    for shipment in shipments:
        X = prepare_shipment_for_prediction(shipment)

        # Predict the category
        encoded_prediction = model.predict(X)[0]
        predicted_category = label_encoder.inverse_transform([encoded_prediction])[0]

        # Get confidence percentage
        probabilities = model.predict_proba(X)[0]

        predicted_class_index = list(model.classes_).index(encoded_prediction)
        confidence_percentage = round(float(probabilities[predicted_class_index]) * 100, 2)

        save_prediction_to_csv(
            shipment,
            predicted_category,
            confidence_percentage
        )

        predictions.append({
            "id": shipment.get("id"),
            "predictedCategory": str(predicted_category),
            "confidencePercentage": confidence_percentage,
        })

    return jsonify({
        "status": "success",
        "predictions": predictions,
    })


load_model_artifact()

if __name__ == "__main__":
    app.run(debug=True, port=5005)
