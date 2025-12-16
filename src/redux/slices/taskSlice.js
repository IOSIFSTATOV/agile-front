import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:8080/agile/tasks'

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(API_URL)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async ({ taskData }, thunkAPI) => {
    try {
      const response = await axios.post(`${API_URL}`, taskData)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (task, thunkAPI) => {
    try {
      const response = await axios.put(`${API_URL}/${task.id}`, task)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id, thunkAPI) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    status: { add: 'idle', fetch: 'idle' },
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading'
        state.items = []
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.status = 'failed'
      })

      .addCase(addTask.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(addTask.rejected, (state) => {
        state.status = 'failed'
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((task) => task.id !== action.payload)
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id)
        if (idx !== -1) {
          state.items[idx] = action.payload
        }
      })
  },
})

export const selectTasks = (state) => state.tasks.items
export default taskSlice.reducer
