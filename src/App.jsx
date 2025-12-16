import { BrowserRouter, Route, Routes } from 'react-router-dom'

import MainLayout from './layouts/MainLayout.js'
import Releases from './components/Releases/Releases.jsx'
import Sprints from './components/Sprints/Sprints.jsx'
import Tasks from './components/Tasks/Tasks.jsx'
import NotFound from './components/NotFound/NotFound.jsx'
import styles from './App.module.css'
import Home from './components/Home/Home.jsx'
function App() {
  return (
    <BrowserRouter>
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="releases" element={<Releases />} />
            <Route path="sprints" element={<Sprints />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
