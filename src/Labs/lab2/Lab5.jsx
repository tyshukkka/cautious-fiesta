import React, { useState, useContext, useEffect } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import Container from '../../components/Container';
import useLoginState from '../../hooks/useLoginState';
import HeaderWithProfile from '../../components/HeaderWithProfile';
import LoginForm from '../../components/LoginForm';
import RegisterForm from '../../components/RegisterForm';
import FeedbackSection from '../../components/FeedbackSection';
import ProfileEditForm from '../../components/ProfileEditForm';

const Lab5 = () => {
  const { theme } = useContext(ThemeContext);
  const { 
    isLoggedIn, 
    currentUser, 
    login, 
    logout, 
    updateProfile,
    loading: userLoading 
  } = useLoginState();
  
  const [activeTab, setActiveTab] = useState('login');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [users, setUsers] = useState([]);

  // Загрузка всех пользователей при монтировании
  useEffect(() => {
    fetch('http://localhost:3001/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Ошибка загрузки пользователей:', err));
  }, []);

  const handleLogin = async (user) => {
    // Вся логика теперь в Redux через useLoginState
    console.log('Пользователь авторизован:', user);
  };

  const handleRegister = async (user) => {
    console.log('Пользователь зарегистрирован:', user);
    // После регистрации переключаем на вкладку логина
    setActiveTab('login');
  };

  const handleLogout = () => {
    logout();
    setIsEditingProfile(false);
  };

  const handleUpdateProfile = async (updatedUserData) => {
    try {
      await updateProfile(currentUser.id, updatedUserData);
      setIsEditingProfile(false);
      alert('Профиль успешно обновлен!');
    } catch (error) {
      console.error('Ошибка обновления профиля:', error);
      alert('Ошибка при обновлении профиля');
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={{
        backgroundColor: theme === 'light' ? '#ffffff' : '#2c3e50',
        color: theme === 'light' ? '#000000' : '#ffffff',
        minHeight: '100vh',
        transition: 'all 0.3s ease',
      }}>
        <header style={{
          backgroundColor: '#2c3e50',
          color: '#ecf0f1',
          padding: '12px 20px',
          textAlign: 'center',
        }}>
          <div style={{ fontWeight: 700 }}>Лабораторная работа 5 - Авторизация</div>
        </header>

        <Container>
          <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Лабораторная работа 5</h1>
          <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
            Формы авторизации, регистрации и обратной связи
          </h2>

          {/* Табы для переключения между логином и регистрацией */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '30px',
            borderBottom: `2px solid ${theme === 'light' ? '#bdc3c7' : '#34495e'}` 
          }}>
            <button
              onClick={() => setActiveTab('login')}
              style={{
                padding: '10px 30px',
                backgroundColor: activeTab === 'login' ? '#3498db' : 'transparent',
                color: activeTab === 'login' ? 'white' : (theme === 'light' ? '#2c3e50' : '#ecf0f1'),
                border: 'none',
                borderBottom: activeTab === 'login' ? '2px solid #3498db' : 'none',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: activeTab === 'login' ? 'bold' : 'normal',
              }}
            >
              Вход
            </button>
            <button
              onClick={() => setActiveTab('register')}
              style={{
                padding: '10px 30px',
                backgroundColor: activeTab === 'register' ? '#3498db' : 'transparent',
                color: activeTab === 'register' ? 'white' : (theme === 'light' ? '#2c3e50' : '#ecf0f1'),
                border: 'none',
                borderBottom: activeTab === 'register' ? '2px solid #3498db' : 'none',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: activeTab === 'register' ? 'bold' : 'normal',
              }}
            >
              Регистрация
            </button>
          </div>

          {activeTab === 'login' ? (
            <LoginForm onLogin={handleLogin} />
          ) : (
            <RegisterForm onRegister={handleRegister} />
          )}
        </Container>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: theme === 'light' ? '#ffffff' : '#2c3e50',
      color: theme === 'light' ? '#000000' : '#ffffff',
      minHeight: '100vh',
      transition: 'all 0.3s ease',
    }}>
      <HeaderWithProfile user={currentUser} onLogout={handleLogout} />
      
      <Container>
        <h1>Лабораторная работа 5</h1>
        
        {/* Панель управления профилем */}
        <div style={{ 
          padding: '20px', 
          backgroundColor: theme === 'light' ? '#ecf0f1' : '#34495e',
          borderRadius: '8px',
          marginBottom: '30px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ color: '#27ae60', marginBottom: '5px' }}>Добро пожаловать, {currentUser.name}!</h3>
              <p style={{ margin: 0 }}>Email: {currentUser.email}</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#7f8c8d' }}>
                Зарегистрирован: {new Date(currentUser.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginRight: '10px',
                }}
              >
                {isEditingProfile ? 'Отменить' : 'Редактировать профиль'}
              </button>
            </div>
          </div>

          {/* Форма редактирования профиля */}
          {isEditingProfile && (
            <ProfileEditForm 
              user={currentUser} 
              onUpdate={handleUpdateProfile}
              onCancel={() => setIsEditingProfile(false)}
            />
          )}
        </div>

        {/* Передаем currentUser в FeedbackSection */}
        <FeedbackSection currentUser={currentUser} />
      </Container>
    </div>
  );
};

export default Lab5;