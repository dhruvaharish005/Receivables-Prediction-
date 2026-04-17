import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { ShieldCheck, Loader2, BarChart3, Info } from 'lucide-react';
import './App.css';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    customerID: "0379-NEVHP",
    countryCode: "1",
    invoiceNumber: "INV-1001",
    invoiceAmount: "1500",
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: "",
    paperlessDate: "",
    disputed: "No",
    paperlessBill: "Yes",
    delay: 0
  });

  const tunnelUrl = "https://tough-flowers-rule.loca.lt"; 

  const handleRunAnalysis = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${tunnelUrl}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "bypass-tunnel-reminder": "true" },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      const formatted = Object.keys(data.impacts).map(k => ({ name: k, value: data.impacts[k] }));
      setResult({ delay: data.prediction.toFixed(1), impacts: formatted });
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Ensure you bypassed the localtunnel warning page first.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="neat-container">
      <header className="neat-header">
        <ShieldCheck size={40} color="#6366f1" />
        <div>
          <h1>FinTech Risk Sentinel</h1>
          <p>Full Metadata XGBoost Analysis</p>
        </div>
      </header>

      <div className="main-layout">
        <section className="card form-section">
          <div className="section-title"><Info size={16}/> Invoice Inputs</div>
          <form onSubmit={handleRunAnalysis}>
            <div className="row">
              <div className="form-group">
                <label>Customer ID</label>
                <input type="text" className="input" value={formData.customerID}
                  onChange={e => setFormData({...formData, customerID: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Country Code</label>
                <input type="text" className="input" value={formData.countryCode}
                  onChange={e => setFormData({...formData, countryCode: e.target.value})} />
              </div>
            </div>

            <div className="row">
              <div className="form-group">
                <label>Invoice Number</label>
                <input type="text" className="input" value={formData.invoiceNumber}
                  onChange={e => setFormData({...formData, invoiceNumber: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input type="number" className="input" value={formData.invoiceAmount}
                  onChange={e => setFormData({...formData, invoiceAmount: e.target.value})} required />
              </div>
            </div>

            <div className="row">
              <div className="form-group">
                <label>Invoice Date</label>
                <input type="date" className="input" value={formData.invoiceDate}
                  onChange={e => setFormData({...formData, invoiceDate: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input type="date" className="input" value={formData.dueDate}
                  onChange={e => setFormData({...formData, dueDate: e.target.value})} />
              </div>
            </div>

            <div className="row">
              <div className="form-group">
                <label>Paperless Date</label>
                <input type="date" className="input" value={formData.paperlessDate}
                  onChange={e => setFormData({...formData, paperlessDate: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Dist. Delay</label>
                <input type="number" className="input" value={formData.delay}
                  onChange={e => setFormData({...formData, delay: e.target.value})} />
              </div>
            </div>

            <div className="row">
              <div className="form-group">
                <label>Disputed?</label>
                <select className="input" value={formData.disputed}
                  onChange={e => setFormData({...formData, disputed: e.target.value})}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div className="form-group">
                <label>Paperless Bill?</label>
                <select className="input" value={formData.paperlessBill}
                  onChange={e => setFormData({...formData, paperlessBill: e.target.value})}>
                  <option>Yes</option><option>No</option>
                </select>
              </div>
            </div>

            <button className="btn" disabled={loading}>
              {loading ? <Loader2 className="spinner" /> : "Run AI Prediction"}
            </button>
          </form>
        </section>

        <section className="card result-section">
          <div className="section-title"><BarChart3 size={16}/> Prediction Breakdown</div>
          {result ? (
            <div className="result-content">
              <div className="res-val">+{result.delay} <small>Days Late</small></div>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.impacts} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={140} tick={{fontSize: 10}} axisLine={false} />
                    <ReferenceLine x={0} stroke="#cbd5e1" />
                    <Bar dataKey="value">
                      {result.impacts.map((en, i) => (
                        <Cell key={i} fill={en.value > 0 ? '#ef4444' : '#3b82f6'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="placeholder">
              <BarChart3 size={48} />
              <p>Ready for Analysis</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default App;