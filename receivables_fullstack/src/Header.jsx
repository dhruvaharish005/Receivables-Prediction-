import React from 'react';
import { Search } from 'lucide-react';

const Header = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
      <div>
        <h2 style={{ margin: 0 }}>Receivables Prediction Model</h2>
        <p style={{ color: '#64748b', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
          Data-driven forecasting for invoice payment cycles.
        </p>
      </div>
      <div style={{ position: 'relative' }}>
        <Search style={{ position: 'absolute', left: '10px', top: '10px', color: '#94a3b8' }} size={18} />
        <input 
          type="text" 
          placeholder="Search Customer ID..." 
          style={{ padding: '8px 12px 8px 35px', borderRadius: '8px', border: '1px solid #e2e8f0', width: '250px' }} 
        />
      </div>
    </div>
  );
};

export default Header;