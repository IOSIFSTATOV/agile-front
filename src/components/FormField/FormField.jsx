import styles from './FormField.module.css'

const FormField = ({
  label,
  type = 'text',
  value,
  onChange,
  maxLength,
  options = [],
  placeholder = 'Select option',
}) => {
  return (
    <div className={styles.container}>
      <label>{label}</label>
      {type === 'select' ? (
        <select value={value} onChange={onChange} className={styles.select}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          placeholder={placeholder}
        />
      )}
    </div>
  )
}

export default FormField
