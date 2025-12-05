// src/redux/feedbackSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { 
  fetchFeedbacks, 
  addFeedback, 
  updateFeedback, 
  deleteFeedback 
} from '../api';

// Асинхронные действия
export const getFeedbacks = createAsyncThunk(
  'feedbacks/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      console.log('Загрузка всех отзывов...');
      const data = await fetchFeedbacks();
      console.log('Загружено отзывов:', data.length);
      return data;
    } catch (error) {
      console.error('Ошибка загрузки отзывов:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const createFeedback = createAsyncThunk(
  'feedbacks/create',
  async (feedback, { rejectWithValue }) => {
    try {
      console.log('Создание отзыва:', feedback);
      const newFeedback = await addFeedback(feedback);
      console.log('Отзыв создан:', newFeedback);
      return newFeedback;
    } catch (error) {
      console.error('Ошибка создания отзыва:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const editFeedback = createAsyncThunk(
  'feedbacks/update',
  async ({ id, feedback }, { rejectWithValue }) => {
    try {
      const stringId = id.toString(); // ← В строку!
      console.log('Редактирование отзыва ID:', stringId);
      
      const updatedFeedback = await updateFeedback(stringId, feedback);
      return updatedFeedback;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFeedback = createAsyncThunk(
  'feedbacks/delete',
  async (id, { rejectWithValue }) => {
    try {
      console.log('removeFeedback вызван с id:', id);
      const deletedId = await deleteFeedback(id);
      console.log('Удален отзыв с ID:', deletedId);
      return deletedId;
    } catch (error) {
      console.error('Ошибка удаления отзыва:', error);
      return rejectWithValue(error.message);
    }
  }
);

const feedbackSlice = createSlice({
  name: 'feedbacks',
  initialState: {
    items: [],
    loading: false,
    error: null,
    currentFeedback: null,
    lastAction: null
  },
  reducers: {
    setCurrentFeedback: (state, action) => {
      state.currentFeedback = action.payload;
    },
    clearCurrentFeedback: (state) => {
      state.currentFeedback = null;
    },
    clearFeedbackError: (state) => {
      state.error = null;
    },
    resetEditing: (state) => {
      state.currentFeedback = null;
    },
    setLastAction: (state, action) => {
      state.lastAction = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Получение всех отзывов
      .addCase(getFeedbacks.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.lastAction = 'fetching';
      })
      .addCase(getFeedbacks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastAction = 'fetched';
        console.log('Отзывы загружены в состояние:', action.payload.length);
      })
      .addCase(getFeedbacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.lastAction = 'fetch_error';
      })
      
      // Создание отзыва
      .addCase(createFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.lastAction = 'creating';
      })
      .addCase(createFeedback.fulfilled, (state, action) => {
        state.loading = false;
        // Проверяем, нет ли уже такого отзыва
        const exists = state.items.some(item => item.id === action.payload.id);
        if (!exists) {
          state.items.unshift(action.payload);
          console.log('Отзыв добавлен в состояние:', action.payload.id);
        } else {
          console.log('Отзыв уже существует в состоянии:', action.payload.id);
        }
        state.lastAction = 'created';
      })
      .addCase(createFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.lastAction = 'create_error';
      })
      
      // Обновление отзыва
      .addCase(editFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.lastAction = 'updating';
      })
      .addCase(editFeedback.fulfilled, (state, action) => {
  state.loading = false;
  
  const payloadId = action.payload.id.toString();
  console.log('Обновляем отзыв с ID:', payloadId);
  
  const index = state.items.findIndex(item => 
    item.id.toString() === payloadId
  );
        
        console.log('Найден индекс:', index);
        
        if (index !== -1) {
          // Обновляем существующий отзыв
          state.items[index] = action.payload;
          console.log('Отзыв обновлен на позиции', index);
        } else {
          // Если не нашли, добавляем новый
          console.log('Отзыв не найден, добавляем как новый');
          state.items.unshift(action.payload);
        }
        
        state.lastAction = 'updated';
      })
      .addCase(editFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.lastAction = 'update_error';
      })
      
      // Удаление отзыва
      .addCase(removeFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.lastAction = 'deleting';
      })
      .addCase(removeFeedback.fulfilled, (state, action) => {
  state.loading = false;
  
  const idToRemove = action.payload.toString(); // ← строка!
  console.log('Удаляем отзыв с ID:', idToRemove);
  
  state.items = state.items.filter(item => 
    item.id.toString() !== idToRemove
  );
  
  state.lastAction = 'deleted';
})
      .addCase(removeFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.lastAction = 'delete_error';
      });
  }
});

export const { 
  setCurrentFeedback, 
  clearCurrentFeedback, 
  clearFeedbackError,
  resetEditing,
  setLastAction
} = feedbackSlice.actions;
export default feedbackSlice.reducer;