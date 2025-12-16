import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:8080/agile/sprints'

export const fetchSprints = createAsyncThunk(
  'sprints/fetchSprints',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(API_URL)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const fetchSprintTitles = createAsyncThunk(
  'sprint/fetchTitles',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_URL}/titles`)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const addSprint = createAsyncThunk(
  'sprints/addSprints',
  async (sprintData, thunkAPI) => {
    try {
      const response = await axios.post(API_URL, sprintData)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const updateSprint = createAsyncThunk(
  'sprints/updateSprint',
  async ({ id, sprintData }, thunkAPI) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, sprintData)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const deleteSprint = createAsyncThunk(
  'sprints/deleteSprints',
  async (id, thunkAPI) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
  }
)

const sprintSlice = createSlice({
  name: 'sprints',
  initialState: {
    items: [],
    status: { add: 'idle', fetch: 'idle' },
    sprintTitles: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchSprints.pending, (state) => {
        state.status.fetch = 'loading'
        state.items = []
      })
      .addCase(fetchSprints.fulfilled, (state, action) => {
        state.status.fetch = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchSprints.rejected, (state) => {
        state.status.fetch = 'failed'
      })

      .addCase(fetchSprintTitles.pending, (state) => {
        state.status.fetch = 'loading'
      })
      .addCase(fetchSprintTitles.fulfilled, (state, action) => {
        state.status.fetch = 'succeeded'
        state.sprintTitles = action.payload
      })
      .addCase(fetchSprintTitles.rejected, (state, action) => {
        state.status.fetch = 'failed'
        state.error = action.payload
      })

      .addCase(addSprint.pending, (state) => {
        state.status.add = 'loading'
      })
      .addCase(addSprint.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(addSprint.rejected, (state) => {
        state.status.add = 'failed'
      })

      .addCase(deleteSprint.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (release) => release.id !== action.payload
        )
      })
      .addCase(updateSprint.fulfilled, (state, action) => {
        const idx = state.items.findIndex((s) => s.id === action.payload.id)
        if (idx !== -1) {
          state.items[idx] = action.payload
        }
      })
  },
})

export const selectSprints = (state) => state.sprints.items
export const selectSprintTitles = (state) => state.sprints.sprintTitles
export default sprintSlice.reducer
