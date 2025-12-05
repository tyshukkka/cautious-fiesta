import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const HeaderWithProfile = ({ user, onLogout }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <header style={{
      backgroundColor: '#2c3e50',
      color: '#ecf0f1',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <div style={{ fontWeight: 700 }}>Лабораторные работы</div>
      
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>{user.name}</span>
          <button
            onClick={onLogout}
            style={{
              padding: '6px 12px',
              backgroundColor: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            Выйти
          </button>
        </div>
      )}
    </header>
  );
};

export default HeaderWithProfile;