import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    zip1: '',
    zip2: '',
    distance: '',
    weight: '', volume: '',
    adr: false,
    extras: []
  });
  const [result, setResult] = useState(null);

  const extraServicesOptions = [
    "Express Delivery", "Temperature Controlled", "Tail Lift Required", 
    "Insurance", "Weekend Delivery"
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox' && name === 'extras') {
      const updatedExtras = checked 
        ? [...formData.extras, value]
        : formData.extras.filter(item => item !== value);
      setFormData({...formData, extras: updatedExtras});
    } else {
      setFormData({...formData, [name]: type === 'checkbox' ? checked : value});
    }
  };

  const predictCost = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5005/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error predicting cost:', error);
      alert('Ensure API is running on localhost:5005');
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="header">
          <h1>KLG Europe</h1>
          <p>Shipment Cost Predictor</p>
        </div>

        <div className="info-banner">
          <div className="icon">ℹ️</div>
          <div>
            <strong>Get accurate cost predictions in seconds</strong>
            <div style={{fontSize: '13px', marginTop: '4px'}}>Fill out the origin, destination, and payload details.</div>
          </div>
        </div>

        <form onSubmit={predictCost}>
          <div className="section-title">Shipment Details</div>
          
          <div className="location-row">
            <div className="pin-icon pin-blue">📍</div>
            <div className="input-row">
              <input type="text" className="input-field" placeholder="Origin Zip Code" name="zip1" value={formData.zip1} onChange={handleInputChange} required />
            </div>
          </div>

          <div className="location-row" style={{marginBottom: '24px'}}>
            <div className="pin-icon pin-green">🎯</div>
            <div className="input-row">
              <input type="text" className="input-field" placeholder="Destination Zip Code" name="zip2" value={formData.zip2} onChange={handleInputChange} required />
            </div>
          </div>

          <button type="button" className="add-btn">+ Add Destination</button>

          <div className="section-title">Distance & Cargo Details</div>
          
          <div className="form-group">
            <label>Distance (km) <span style={{color: '#888', float: 'right'}}>Optional - Auto-calculated</span></label>
            <input type="number" className="input-field" placeholder="Leave empty for automatic calculation" name="distance" value={formData.distance} onChange={handleInputChange} />
          </div>

          <div className="grid-2">
            <div>
              <label>Weight (kg)</label>
              <input type="number" className="input-field" placeholder="e.g. 15000" name="weight" value={formData.weight} onChange={handleInputChange} required/>
            </div>
            <div>
              <label>Volume (LDM)</label>
              <input type="number" className="input-field" step="0.1" placeholder="e.g. 12.5" name="volume" value={formData.volume} onChange={handleInputChange} />
            </div>
          </div>

          <div className="section-title">Special Conditions & Extra Services</div>
          
          <div className="adr-section">
            <div>
              <strong>⚠️ Dangerous Goods (ADR)</strong>
              <div style={{fontSize: '12px', color: '#666', marginTop: '4px'}}>Requires certified carrier</div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" name="adr" checked={formData.adr} onChange={handleInputChange} />
              <span className="slider"></span>
            </label>
          </div>

          <div className="checkbox-grid">
            {extraServicesOptions.map(service => (
              <label className="checkbox-label" key={service}>
                <input type="checkbox" name="extras" value={service} checked={formData.extras.includes(service)} onChange={handleInputChange} />
                {service}
              </label>
            ))}
          </div>

          <button type="submit" className="submit-btn">Predict Cost</button>
        </form>

        {result && (
          <div className="result-box">
            <div>Estimated Cost</div>
            <h2>{result.predictedCost.toFixed(2)} {result.currency}</h2>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
