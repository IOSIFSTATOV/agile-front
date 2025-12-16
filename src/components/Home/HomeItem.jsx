import { Link } from 'react-router-dom'

import styles from './HomeItem.module.css'

const HomeItem = ({ title, path, color, icon: Icon }) => {
  return (
    <Link to={path} className={styles.card} style={{ backgroundColor: color }}>
      <div className={styles.content}>
        {Icon && <Icon className={styles.icon} />}
        <h2>{title}</h2>
      </div>
    </Link>
  )
}

export default HomeItem
