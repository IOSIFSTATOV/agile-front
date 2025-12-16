import styles from './PrimaryButton.module.css'

const PrimaryButton = ({
  type = 'button',
  children,
  icon,
  onClick,
  buttonName,
}) => {
  return (
    <button type={type} className={styles.primaryButton} onClick={onClick}>
      {buttonName}
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  )
}

export default PrimaryButton
