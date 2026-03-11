import React from 'react';

function Usuario() {
  return (
    <div className="usuario-container" style={{ margin: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#333', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
        Panel de Usuario
      </h2>
      <p style={{ marginTop: '15px' }}>
        Bienvenido a tu área personal. 
      </p>
      <div className="status-badge" style={{ display: 'inline-block', backgroundColor: '#e9ecef', padding: '5px 10px', borderRadius: '5px', fontSize: '0.9em' }}>
        Estado: Activo
      </div>
    </div>
  );
}

export default Usuario;