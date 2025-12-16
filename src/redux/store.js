import { configureStore } from '@reduxjs/toolkit'

import releasesReducer from './slices/releasesSlice.js'
import sprintsReducer from './slices/sprintsSlice.js'
import taskReducer from './slices/taskSlice.js'

const store = configureStore({
  reducer: {
    releases: releasesReducer,
    sprints: sprintsReducer,
    tasks: taskReducer,
  },
})

export default store
