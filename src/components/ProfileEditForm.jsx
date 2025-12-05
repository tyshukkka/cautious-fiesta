// src/components/ProfileEditForm.jsx
import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ProfileEditForm = ({ user, onUpdate, onCancel }) => {
  const { theme } = useContext(ThemeContext);
  
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Имя обязательно';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Имя должно быть не менее 2 символов';
    }

    if (!formData.email) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }

    // Проверяем пароль только если пользователь хочет его изменить
    if (formData.newPassword) {
      if (formData.newPassword.length < 6) {
        newErrors.newPassword = 'Новый пароль должен быть не менее 6 символов';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Подтверждение пароля обязательно';
      } else if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
      }
      
      if (!formData.currentPassword) {
        newErrors.currentPassword = 'Текущий пароль обязателен для смены пароля';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Проверяем текущий пароль, если пытаемся сменить пароль
      if (formData.newPassword) {
        const checkResponse = await fetch(`http://localhost:3001/users?id=${user.id}&password=${formData.currentPassword}`);
        const userCheck = await checkResponse.json();
        
        if (userCheck.length === 0) {
          setErrors({ currentPassword: 'Неверный текущий пароль' });
          setIsLoading(false);
          return;
        }
      }

      // Подготовка данных для обновления
      const updatedData = {
        name: formData.name,
        email: formData.email,
        // Обновляем пароль только если указан новый
        ...(formData.newPassword && { password: formData.newPassword })
      };

      // Отправляем запрос на обновление
      const response = await fetch(`http://localhost:3001/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Ошибка обновления профиля');
      }

      const updatedUser = await response.json();
      
      // Вызываем колбэк родительского компонента
      onUpdate(updatedUser);
      
      setSuccessMessage('Профиль успешно обновлен!');
      setTimeout(() => setSuccessMessage(''), 3000);
      
      // Очищаем поля паролей
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      
    } catch (error) {
      console.error('Ошибка обновления профиля:', error);
      setErrors({ general: 'Произошла ошибка при обновлении профиля' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      marginTop: '20px',
      padding: '20px',
      border: `2px solid ${theme === 'light' ? '#bdc3c7' : '#34495e'}`,
      borderRadius: '8px',
      backgroundColor: theme === 'light' ? '#ffffff' : '#2c3e50',
    }}>
      <h4 style={{ marginBottom: '20px' }}>Редактирование профиля</h4>
      
      {successMessage && (
        <div style={{
          padding: '10px',
          backgroundColor: '#27ae60',
          color: 'white',
          borderRadius: '4px',
          marginBottom: '15px',
          textAlign: 'center'
        }}>
          {successMessage}
        </div>
      )}
      
      {errors.general && (
        <div style={{
          padding: '10px',
          backgroundColor: '#e74c3c',
          color: 'white',
          borderRadius: '4px',
          marginBottom: '15px',
          textAlign: 'center'
        }}>
          {errors.general}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Имя:
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${errors.name ? '#e74c3c' : '#bdc3c7'}`,
              borderRadius: '4px',
              backgroundColor: theme === 'light' ? '#ffffff' : '#34495e',
              color: theme === 'light' ? '#000000' : '#ffffff',
              boxSizing: 'border-box',
            }}
            placeholder="Введите ваше имя"
            disabled={isLoading}
          />
          {errors.name && (
            <span style={{ color: '#e74c3c', fontSize: '12px' }}>
              {errors.name}
            </span>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Email:
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${errors.email ? '#e74c3c' : '#bdc3c7'}`,
              borderRadius: '4px',
              backgroundColor: theme === 'light' ? '#ffffff' : '#34495e',
              color: theme === 'light' ? '#000000' : '#ffffff',
              boxSizing: 'border-box',
            }}
            placeholder="Введите ваш email"
            disabled={isLoading}
          />
          {errors.email && (
            <span style={{ color: '#e74c3c', fontSize: '12px' }}>
              {errors.email}
            </span>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Текущий пароль (для смены пароля):
          </label>
          <input
            type="password"
            name="currentPassword"
            value={formData.currentPassword}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${errors.currentPassword ? '#e74c3c' : '#bdc3c7'}`,
              borderRadius: '4px',
              backgroundColor: theme === 'light' ? '#ffffff' : '#34495e',
              color: theme === 'light' ? '#000000' : '#ffffff',
              boxSizing: 'border-box',
            }}
            placeholder="Введите текущий пароль"
            disabled={isLoading}
          />
          {errors.currentPassword && (
            <span style={{ color: '#e74c3c', fontSize: '12px' }}>
              {errors.currentPassword}
            </span>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Новый пароль (оставьте пустым, если не хотите менять):
          </label>
          <input
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${errors.newPassword ? '#e74c3c' : '#bdc3c7'}`,
              borderRadius: '4px',
              backgroundColor: theme === 'light' ? '#ffffff' : '#34495e',
              color: theme === 'light' ? '#000000' : '#ffffff',
              boxSizing: 'border-box',
            }}
            placeholder="Введите новый пароль"
            disabled={isLoading}
          />
          {errors.newPassword && (
            <span style={{ color: '#e74c3c', fontSize: '12px' }}>
              {errors.newPassword}
            </span>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Подтверждение нового пароля:
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${errors.confirmPassword ? '#e74c3c' : '#bdc3c7'}`,
              borderRadius: '4px',
              backgroundColor: theme === 'light' ? '#ffffff' : '#34495e',
              color: theme === 'light' ? '#000000' : '#ffffff',
              boxSizing: 'border-box',
            }}
            placeholder="Повторите новый пароль"
            disabled={isLoading}
          />
          {errors.confirmPassword && (
            <span style={{ color: '#e74c3c', fontSize: '12px' }}>
              {errors.confirmPassword}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: isLoading ? '#7f8c8d' : '#27ae60',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              flex: 1,
            }}
            disabled={isLoading}
          >
            {isLoading ? 'Сохранение...' : 'Сохранить изменения'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '10px 20px',
              backgroundColor: '#95a5a6',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              flex: 1,
            }}
            disabled={isLoading}
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileEditForm;