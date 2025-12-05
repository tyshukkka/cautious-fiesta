const API_URL = 'http://localhost:3001';

// ===== ПОЛЬЗОВАТЕЛИ =====
export const fetchUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) throw new Error('Ошибка загрузки пользователей');
  return await response.json();
};

export const registerUser = async (userData) => {
  try {
    // Сначала получим всех пользователей
    const users = await fetchUsers();
    
    // Проверяем email
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
      throw new Error('Пользователь с таким email уже существует');
    }
    
    // Найдем максимальный ID
    const maxId = users.length > 0 
      ? Math.max(...users.map(user => user.id))
      : 0;
    
    const nextId = maxId + 1;
    
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...userData,
        id: nextId, // Простые числа
        createdAt: new Date().toISOString(),
        role: 'user'
      }),
    });
    
    if (!response.ok) throw new Error('Ошибка регистрации');
    return await response.json();
    
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/users?email=${email}&password=${password}`);
  if (!response.ok) throw new Error('Ошибка авторизации');
  const users = await response.json();
  return users[0] || null;
};

export const updateUserProfile = async (userId, userData) => {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) throw new Error('Ошибка обновления профиля');
  return await response.json();
};

export const deleteUser = async (userId) => {
  const response = await fetch(`${API_URL}/users/${userId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Ошибка удаления пользователя');
  return userId;
};

// ===== ОТЗЫВЫ =====
export const fetchFeedbacks = async () => {
  const response = await fetch(`${API_URL}/feedbacks`);
  if (!response.ok) throw new Error('Ошибка загрузки отзывов');
  
  const data = await response.json();
  
  // Убедимся что ID строки (на всякий случай)
  return data.map(feedback => ({
    ...feedback,
    id: feedback.id.toString() // Гарантируем строку
  }));
};
export const addFeedback = async (feedback) => {
  console.log('Создание нового отзыва');
  
  try {
    // Получим все отзывы
    const allResponse = await fetch(`${API_URL}/feedbacks`);
    const allFeedbacks = await allResponse.json();
    
    console.log('Существующие отзывы:', allFeedbacks);
    
    // Найдем максимальный ID КАК ЧИСЛО, потом преобразуем в строку
    const maxId = allFeedbacks.length > 0 
      ? Math.max(...allFeedbacks.map(fb => {
          const id = parseInt(fb.id, 10); // Парсим как число
          return isNaN(id) ? 0 : id;
        }))
      : 0;
    
    const nextId = (maxId + 1).toString(); // ← СТРОКА!
    
    console.log(`Следующий ID (строка): ${nextId}`);
    
    // Создаем отзыв со СТРОКОВЫМ ID
    const feedbackWithId = {
      ...feedback,
      id: nextId // ← СТРОКА!
    };
    
    const response = await fetch(`${API_URL}/feedbacks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedbackWithId),
    });
    
    if (!response.ok) throw new Error('Ошибка добавления отзыва');
    
    const result = await response.json();
    console.log('Создан отзыв:', result);
    return result;
    
  } catch (error) {
    console.error('Ошибка:', error);
    throw error;
  }
};

export const updateFeedback = async (id, feedback) => {
  const stringId = id.toString(); // ← В строку!
  console.log('Обновление отзыва ID:', stringId);
  
  const response = await fetch(`${API_URL}/feedbacks/${stringId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...feedback, id: stringId }),
  });
  
  if (!response.ok) throw new Error('Ошибка обновления отзыва');
  return await response.json();
};

export const deleteFeedback = async (id) => {
  const stringId = id.toString(); // ← В строку!
  console.log('Удаление отзыва ID:', stringId);
  
  const response = await fetch(`${API_URL}/feedbacks/${stringId}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) throw new Error('Ошибка удаления отзыва');
  return stringId; // ← Возвращаем строку!
};