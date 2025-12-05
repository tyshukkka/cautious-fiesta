import React from 'react';

function Header() {
  return (
    <header style={{
      backgroundColor: '#2c3e50',
      color: '#ecf0f1',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ fontWeight: 700 }}>Лабораторные работы</div>
    </header>
  );
}

export default Header;