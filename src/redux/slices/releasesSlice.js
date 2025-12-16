import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = 'http://localhost:8080/agile/releases'
const STATUS_URL = 'http://localhost:8080/agile/release_status'

const getErrorMessage = (error) =>
  error.response?.data?.message || error.response?.data || error.message

export const fetchReleases = createAsyncThunk(
  'releases/fetchReleases',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(API_URL)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)
export const fetchReleaseStatuses = createAsyncThunk(
  'releases/fetchReleaseStatuses',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(STATUS_URL)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)

export const fetchReleaseVersions = createAsyncThunk(
  'releases/fetchVersions',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_URL}/versions`)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)

export const addRelease = createAsyncThunk(
  'releases/addRelease',
  async (releaseData, thunkAPI) => {
    try {
      const res = await axios.post(API_URL, releaseData)
      return res.data
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)

export const updateRelease = createAsyncThunk(
  'releases/updateRelease',
  async (release, thunkAPI) => {
    try {
      const response = await axios.put(`${API_URL}/${release.id}`, release)
      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)

export const deleteRelease = createAsyncThunk(
  'releases/deleteRelease',
  async (id, thunkAPI) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(getErrorMessage(error))
    }
  }
)

const releasesSlice = createSlice({
  name: 'releases',
  initialState: {
    items: [],
    releaseVersions: [],
    releaseStatuses: [],
    status: {
      fetch: 'idle',
      statuses: 'idle',
      add: 'idle',
      update: 'idle',
      delete: 'idle',
    },
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchReleases.pending, (state) => {
        state.status.fetch = 'loading'
        state.error = null
        // state.items = []
      })
      .addCase(fetchReleases.fulfilled, (state, action) => {
        state.status.fetch = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchReleases.rejected, (state, action) => {
        state.status.fetch = 'failed'
        state.error = action.payload
      })
      .addCase(fetchReleaseStatuses.pending, (state) => {
        state.status.statuses = 'loading'
        state.error = null
      })
      .addCase(fetchReleaseStatuses.fulfilled, (state, action) => {
        state.status.statuses = 'succeeded'
        state.releaseStatuses = action.payload
      })
      .addCase(fetchReleaseStatuses.rejected, (state, action) => {
        state.status.statuses = 'failed'
        state.error = action.payload
      })

      .addCase(fetchReleaseVersions.pending, (state) => {
        state.status.fetch = 'loading'
        state.error = null
      })
      .addCase(fetchReleaseVersions.fulfilled, (state, action) => {
        state.status.fetch = 'succeeded'
        state.releaseVersions = action.payload
      })
      .addCase(fetchReleaseVersions.rejected, (state, action) => {
        state.status.fetch = 'failed'
        state.error = action.payload
      })

      .addCase(addRelease.pending, (state) => {
        state.status.add = 'loading'
        state.error = null
      })
      .addCase(addRelease.fulfilled, (state, action) => {
        state.status.add = 'succeeded'
        state.items.push(action.payload)
      })
      .addCase(addRelease.rejected, (state, action) => {
        state.status.add = 'failed'
        state.error = action.payload
      })

      .addCase(deleteRelease.pending, (state) => {
        state.status.delete = 'loading'
        state.error = null
      })
      .addCase(deleteRelease.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (release) => release.id !== action.payload
        )
      })
      .addCase(deleteRelease.rejected, (state, action) => {
        state.status.delete = 'failed'
        state.error = action.payload
      })

      .addCase(updateRelease.pending, (state) => {
        state.status.update = 'loading'
        state.error = null
      })
      .addCase(updateRelease.fulfilled, (state, action) => {
        const idx = state.items.findIndex((r) => r.id === action.payload.id)
        if (idx !== -1) {
          state.items[idx] = action.payload
        }
      })
      .addCase(updateRelease.rejected, (state, action) => {
        state.status.update = 'failed'
        state.error = action.payload
      })
  },
})

export const { clearError } = releasesSlice.actions
export const selectReleases = (state) => state.releases.items
export const selectReleaseVersions = (state) => state.releases.releaseVersions
export const selectReleaseStatuses = (state) => state.releases.releaseStatuses
export const selectFetchStatus = (state) => state.releases.status.fetch
export const selectAddStatus = (state) => state.releases.status.add
export const selectError = (state) => state.releases.error
export default releasesSlice.reducer
