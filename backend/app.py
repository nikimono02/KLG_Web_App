import os
import csv
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
# Enable CORS so the React frontend can communicate with the backend
CORS(app)

@app.route('/api/predict', methods=['POST'])
def predict_cost():
    data = request.json
    
    # This is a sample predictive logic based on the Figma form inputs:
    
    base_cost = 50.00
    
    # 1. Distance Calculation (Simulated)
    distance = data.get('distance', 0)
    if not distance:
        distance = 450  # fallback assumption
    else:
        distance = float(distance)
        
    cost = base_cost + (distance * 0.12)
    
    # 2. Weight Factor
    weight = data.get('weight')
    if weight:
        cost += float(weight) * 0.03
        
    # 3. Special conditions
    if data.get('adr'): # Dangerous Goods
        cost += 200.00
        
    # Extra services
    extras = data.get('extras', [])
    if 'Express Delivery' in extras:
        cost *= 1.3
    if 'Temperature Controlled' in extras:
        cost += 150
    if 'Tail Lift Required' in extras:
        cost += 45
    if 'Insurance' in extras:
        cost += 100
        
    predicted_cost = round(cost, 2)
    
    # Save the request to a CSV "database"
    csv_file = 'predictions_database.csv'
    file_exists = os.path.isfile(csv_file)
    
    with open(csv_file, mode='a', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        # Write the header if the file is newly created
        if not file_exists:
            writer.writerow([
                'timestamp', 'zip1', 'zip2', 
                'distance', 'weight', 'volume', 'adr', 'extras', 'predicted_cost'
            ])
            
        # Write the data row
        writer.writerow([
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            data.get('zip1', ''),
            data.get('zip2', ''),
            distance,
            data.get('weight', ''),
            data.get('volume', ''),
            data.get('adr', False),
            ', '.join(extras) if extras else '',
            predicted_cost
        ])

    return jsonify({
        "status": "success",
        "predictedCost": predicted_cost,
        "currency": "EUR"
    })

if __name__ == '__main__':
    app.run(debug=True, port=5005)
