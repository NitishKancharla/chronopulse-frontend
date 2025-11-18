import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import {
  Activity,
  Heart,
  Moon,
  TrendingUp,
  User,
  Briefcase,
  Scale,
  Target,
  AlertCircle,
  CheckCircle,
  Lightbulb,
  Footprints,
  Brain,
  Zap,
  Award,
  BarChart3,
  Clock
} from 'lucide-react';

const API_URL = 'https://chronopulse-backend-1.onrender.com';

function App() {
  const [formData, setFormData] = useState({
    age: 30,
    gender: 'Male',
    occupation: 'Software Engineer',
    sleep_duration: 7.0,
    quality_of_sleep: 7,
    physical_activity_level: 60,
    stress_level: 5,
    bmi_category: 'Normal',
    heart_rate: 70,
    daily_steps: 7000,
    systolic_bp: 120,
    diastolic_bp: 80
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('form');

  useEffect(() => {
    fetchModelInfo();
  }, []);

  const fetchModelInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/model-info`);
      setModelInfo(response.data);
    } catch (err) {
      console.error('Error fetching model info:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${API_URL}/predict`, formData);
      setPrediction(response.data);
      setActiveTab('results');
    } catch (err) {
      setError('Error making prediction. Please check your connection and try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPredictionClass = (pred) => {
    if (pred === 'No disorder') return 'prediction-no-disorder';
    if (pred === 'Insomnia') return 'prediction-insomnia';
    return 'prediction-sleep-apnea';
  };

  const getPredictionIcon = (pred) => {
    if (pred === 'No disorder') return <CheckCircle size={64} />;
    return <AlertCircle size={64} />;
  };

  const getHealthScore = () => {
    let score = 100;
    if (formData.sleep_duration < 7) score -= 15;
    if (formData.quality_of_sleep < 6) score -= 10;
    if (formData.stress_level > 6) score -= 15;
    if (formData.physical_activity_level < 30) score -= 10;
    if (formData.daily_steps < 5000) score -= 10;
    if (formData.heart_rate > 90) score -= 10;
    if (formData.systolic_bp > 130 || formData.diastolic_bp > 85) score -= 20;
    return Math.max(score, 0);
  };

  return (
    <div className="App">
      {/* Animated Background */}
      <div className="background-animation">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="container">
        {/* Premium Header */}
        <header className="premium-header">
          <div className="logo-section">
            <div className="logo-icon">
              <Heart className="heart-beat" size={48} />
            </div>
            <div className="logo-text">
              <h1>CHRONO-PULSE AI</h1>
              <p className="tagline">Next-Generation Sleep Health Intelligence</p>
            </div>
          </div>
          
          {modelInfo && (
            <div className="header-stats">
              <div className="stat-card">
                <Brain size={24} />
                <div>
                  <div className="stat-value">{(modelInfo.accuracy * 100).toFixed(1)}%</div>
                  <div className="stat-label">Accuracy</div>
                </div>
              </div>
              <div className="stat-card">
                <Award size={24} />
                <div>
                  <div className="stat-value">{modelInfo.f1_score.toFixed(3)}</div>
                  <div className="stat-label">F1-Score</div>
                </div>
              </div>
              <div className="stat-card">
                <Zap size={24} />
                <div>
                  <div className="stat-value">{modelInfo.model_name.split(' ')[0]}</div>
                  <div className="stat-label">AI Model</div>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            <User size={20} />
            <span>Health Assessment</span>
          </button>
          <button 
            className={`tab-button ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={!prediction}
          >
            <BarChart3 size={20} />
            <span>Results & Insights</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {activeTab === 'form' && (
            <div className="form-container">
              {/* Health Score Widget */}
              <div className="health-score-widget">
                <div className="score-circle">
                  <svg viewBox="0 0 200 200">
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      fill="none"
                      stroke="#e0e0e0"
                      strokeWidth="12"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      strokeDasharray={`${getHealthScore() * 5.65} 565`}
                      strokeLinecap="round"
                      transform="rotate(-90 100 100)"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#667eea" />
                        <stop offset="100%" stopColor="#764ba2" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="score-content">
                    <div className="score-number">{getHealthScore()}</div>
                    <div className="score-label">Health Score</div>
                  </div>
                </div>
                <p className="score-description">
                  Based on your current lifestyle inputs
                </p>
              </div>

              {/* Input Form */}
              <form onSubmit={handleSubmit} className="assessment-form">
                <div className="form-grid-modern">
                  {/* Personal Info Section */}
                  <div className="form-card">
                    <div className="form-card-header">
                      <User size={24} className="section-icon" />
                      <h3>Personal Information</h3>
                    </div>
                    <div className="form-card-body">
                      <div className="input-group">
                        <label>Gender</label>
                        <div className="gender-selector">
                          <button
                            type="button"
                            className={`gender-btn ${formData.gender === 'Male' ? 'active' : ''}`}
                            onClick={() => setFormData({...formData, gender: 'Male'})}
                          >
                            Male
                          </button>
                          <button
                            type="button"
                            className={`gender-btn ${formData.gender === 'Female' ? 'active' : ''}`}
                            onClick={() => setFormData({...formData, gender: 'Female'})}
                          >
                            Female
                          </button>
                        </div>
                      </div>

                      <div className="input-group">
                        <label>Age</label>
                        <input
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          min="18"
                          max="100"
                          className="modern-input"
                        />
                      </div>

                      <div className="input-group">
                        <label><Briefcase size={16} /> Occupation</label>
                        <select 
                          name="occupation" 
                          value={formData.occupation} 
                          onChange={handleInputChange}
                          className="modern-select"
                        >
                          <option value="Accountant">Accountant</option>
                          <option value="Doctor">Doctor</option>
                          <option value="Engineer">Engineer</option>
                          <option value="Lawyer">Lawyer</option>
                          <option value="Manager">Manager</option>
                          <option value="Nurse">Nurse</option>
                          <option value="Sales Representative">Sales Representative</option>
                          <option value="Salesperson">Salesperson</option>
                          <option value="Scientist">Scientist</option>
                          <option value="Software Engineer">Software Engineer</option>
                          <option value="Teacher">Teacher</option>
                        </select>
                      </div>

                      <div className="input-group">
                        <label><Scale size={16} /> BMI Category</label>
                        <select 
                          name="bmi_category" 
                          value={formData.bmi_category} 
                          onChange={handleInputChange}
                          className="modern-select"
                        >
                          <option value="Normal">Normal</option>
                          <option value="Normal Weight">Normal Weight</option>
                          <option value="Obese">Obese</option>
                          <option value="Overweight">Overweight</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Sleep Section */}
                  <div className="form-card">
                    <div className="form-card-header">
                      <Moon size={24} className="section-icon" />
                      <h3>Sleep Patterns</h3>
                    </div>
                    <div className="form-card-body">
                      <div className="input-group">
                        <label>
                          <Clock size={16} /> Sleep Duration
                          <span className="value-badge">{formData.sleep_duration}h</span>
                        </label>
                        <input
                          type="range"
                          name="sleep_duration"
                          value={formData.sleep_duration}
                          onChange={handleInputChange}
                          min="4"
                          max="10"
                          step="0.5"
                          className="modern-slider"
                        />
                        <div className="slider-markers">
                          <span>4h</span>
                          <span>7h</span>
                          <span>10h</span>
                        </div>
                      </div>

                      <div className="input-group">
                        <label>
                          Quality of Sleep
                          <span className="value-badge">{formData.quality_of_sleep}/10</span>
                        </label>
                        <input
                          type="range"
                          name="quality_of_sleep"
                          value={formData.quality_of_sleep}
                          onChange={handleInputChange}
                          min="1"
                          max="10"
                          step="1"
                          className="modern-slider"
                        />
                        <div className="quality-indicators">
                          {[...Array(10)].map((_, i) => (
                            <div 
                              key={i} 
                              className={`quality-dot ${i < formData.quality_of_sleep ? 'active' : ''}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="input-group">
                        <label>
                          <Target size={16} /> Stress Level
                          <span className="value-badge">{formData.stress_level}/10</span>
                        </label>
                        <input
                          type="range"
                          name="stress_level"
                          value={formData.stress_level}
                          onChange={handleInputChange}
                          min="1"
                          max="10"
                          step="1"
                          className="modern-slider stress-slider"
                        />
                        <div className="stress-labels">
                          <span className="stress-low">Low</span>
                          <span className="stress-medium">Medium</span>
                          <span className="stress-high">High</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Activity Section */}
                  <div className="form-card">
                    <div className="form-card-header">
                      <Activity size={24} className="section-icon" />
                      <h3>Physical Activity</h3>
                    </div>
                    <div className="form-card-body">
                      <div className="input-group">
                        <label>
                          Activity Level
                          <span className="value-badge">{formData.physical_activity_level} min</span>
                        </label>
                        <input
                          type="range"
                          name="physical_activity_level"
                          value={formData.physical_activity_level}
                          onChange={handleInputChange}
                          min="0"
                          max="120"
                          step="5"
                          className="modern-slider"
                        />
                        <div className="activity-status">
                          {formData.physical_activity_level < 30 ? (
                            <span className="status-badge low">Low Activity</span>
                          ) : formData.physical_activity_level < 60 ? (
                            <span className="status-badge medium">Moderate Activity</span>
                          ) : (
                            <span className="status-badge high">High Activity</span>
                          )}
                        </div>
                      </div>

                      <div className="input-group">
                        <label><Footprints size={16} /> Daily Steps</label>
                        <input
                          type="number"
                          name="daily_steps"
                          value={formData.daily_steps}
                          onChange={handleInputChange}
                          min="0"
                          max="20000"
                          step="100"
                          className="modern-input"
                        />
                        <div className="steps-progress">
                          <div 
                            className="steps-bar" 
                            style={{width: `${Math.min((formData.daily_steps / 10000) * 100, 100)}%`}}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Health Metrics Section */}
                  <div className="form-card">
                    <div className="form-card-header">
                      <Heart size={24} className="section-icon" />
                      <h3>Vital Signs</h3>
                    </div>
                    <div className="form-card-body">
                      <div className="input-group">
                        <label>Heart Rate (bpm)</label>
                        <input
                          type="number"
                          name="heart_rate"
                          value={formData.heart_rate}
                          onChange={handleInputChange}
                          min="50"
                          max="150"
                          className="modern-input"
                        />
                        <div className="heart-indicator">
                          <Heart 
                            size={20} 
                            className={`heart-icon ${formData.heart_rate > 90 ? 'elevated' : 'normal'}`}
                          />
                          {formData.heart_rate <= 90 ? 'Normal' : 'Elevated'}
                        </div>
                      </div>

                      <div className="bp-group">
                        <label>Blood Pressure</label>
                        <div className="bp-inputs">
                          <div className="bp-input-wrapper">
                            <input
                              type="number"
                              name="systolic_bp"
                              value={formData.systolic_bp}
                              onChange={handleInputChange}
                              min="90"
                              max="180"
                              className="modern-input bp-input"
                            />
                            <span className="bp-label">Systolic</span>
                          </div>
                          <span className="bp-separator">/</span>
                          <div className="bp-input-wrapper">
                            <input
                              type="number"
                              name="diastolic_bp"
                              value={formData.diastolic_bp}
                              onChange={handleInputChange}
                              min="60"
                              max="120"
                              className="modern-input bp-input"
                            />
                            <span className="bp-label">Diastolic</span>
                          </div>
                        </div>
                        <div className="bp-status">
                          {formData.systolic_bp <= 120 && formData.diastolic_bp <= 80 ? (
                            <span className="bp-badge normal">Normal Range</span>
                          ) : formData.systolic_bp <= 130 && formData.diastolic_bp <= 85 ? (
                            <span className="bp-badge elevated">Elevated</span>
                          ) : (
                            <span className="bp-badge high">High</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className="submit-btn-modern" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="spinner-modern"></div>
                      <span>Analyzing Your Health Data...</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp size={24} />
                      <span>Analyze Sleep Health</span>
                      <div className="btn-shine"></div>
                    </>
                  )}
                </button>

                {error && (
                  <div className="error-banner">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            </div>
          )}

          {activeTab === 'results' && prediction && (
            <div className="results-container-modern">
              {/* Main Prediction Card */}
              <div className={`prediction-card-modern ${getPredictionClass(prediction.prediction)}`}>
                <div className="prediction-icon-wrapper">
                  {getPredictionIcon(prediction.prediction)}
                </div>
                <h2 className="prediction-title">{prediction.prediction.toUpperCase()}</h2>
                <p className="prediction-description">
                  {prediction.prediction === 'No disorder' 
                    ? 'Excellent! Your sleep patterns and health metrics are within healthy ranges.' 
                    : prediction.prediction === 'Insomnia'
                    ? 'You may be experiencing symptoms of insomnia. Consider consulting a healthcare professional.'
                    : 'Signs of sleep apnea detected. We recommend scheduling a consultation with a sleep specialist.'}
                </p>
                <div className="prediction-confidence">
                  <span className="confidence-label">Prediction Confidence</span>
                  <span className="confidence-value">
                    {prediction.confidence[prediction.prediction].toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Confidence Distribution */}
              <div className="confidence-section">
                <h3 className="section-title">
                  <BarChart3 size={24} />
                  Confidence Distribution
                </h3>
                <div className="confidence-grid">
                  {Object.entries(prediction.confidence)
                    .sort((a, b) => b[1] - a[1])
                    .map(([disorder, confidence]) => (
                      <div key={disorder} className="confidence-item">
                        <div className="confidence-header">
                          <span className="disorder-name">{disorder}</span>
                          <span className="confidence-percent">{confidence.toFixed(1)}%</span>
                        </div>
                        <div className="confidence-bar-wrapper">
                          <div 
                            className="confidence-bar-fill" 
                            style={{ 
                              width: `${confidence}%`,
                              background: disorder === prediction.prediction 
                                ? 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                                : 'linear-gradient(90deg, #a8b3cf 0%, #c5cae9 100%)'
                            }}
                          >
                            <div className="bar-shimmer"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="recommendations-section">
                <h3 className="section-title">
                  <Lightbulb size={24} />
                  Personalized Recommendations
                </h3>
                <div className="recommendations-grid">
                  {prediction.recommendations.map((rec, index) => (
                    <div key={index} className="recommendation-card">
                      <div className="rec-number">{index + 1}</div>
                      <p className="rec-text">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Info */}
              <div className="model-info-card">
                <div className="model-info-content">
                  <Brain size={32} />
                  <div>
                    <h4>AI Model: {prediction.model_info.model_name}</h4>
                    <p>Accuracy: {(prediction.model_info.accuracy * 100).toFixed(2)}% | Trained on 374 sleep health records</p>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="disclaimer-modern">
                <AlertCircle size={24} />
                <div>
                  <h4>Important Medical Disclaimer</h4>
                  <p>
                    This AI prediction tool is for informational purposes only and does not constitute medical advice, 
                    diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button 
                  className="btn-secondary"
                  onClick={() => setActiveTab('form')}
                >
                  <User size={20} />
                  New Assessment
                </button>
                <button 
                  className="btn-primary"
                  onClick={() => window.print()}
                >
                  <Award size={20} />
                  Download Report
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="premium-footer">
          <div className="footer-content">
            <p>© 2025 Chrono-Pulse AI | Team 5</p>
            <p>Powered by Advanced Machine Learning</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;