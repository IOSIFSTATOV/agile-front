import { useNavigate } from 'react-router-dom'
import { FaBug } from 'react-icons/fa'
import { MdHome } from 'react-icons/md'
import PrimaryButton from '../PrimaryButton/PrimaryButton'
import styles from './NotFound.module.css'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          <FaBug />
          <h2>404 – Not Found</h2>
          <p>Looks like something went wrong. 🚀</p>
          <div className={styles.buttonWrapper}>
            <PrimaryButton icon={<MdHome />} onClick={() => navigate('/')}>
              Go Home
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
