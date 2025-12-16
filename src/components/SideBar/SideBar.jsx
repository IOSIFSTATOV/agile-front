import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars } from 'react-icons/fa'

import styles from './SideBar.module.css'

const SideBar = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={`${styles.container} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.header}>
        <h2 className={styles.logo}>{!collapsed && 'Agile'}</h2>
        <button
          className={styles.toggleBtn}
          onClick={() => setCollapsed(!collapsed)}
        >
          <FaBars />
        </button>
      </div>
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.link}>
          {!collapsed && 'Home'}
        </NavLink>
        <NavLink to="/releases" className={styles.link}>
          {!collapsed && 'Releases'}
        </NavLink>
        <NavLink to="/sprints" className={styles.link}>
          {!collapsed && 'Sprints'}
        </NavLink>
        <NavLink to="/tasks" className={styles.link}>
          {!collapsed && 'Tasks'}
        </NavLink>
      </nav>
    </div>
  )
}

export default SideBar
