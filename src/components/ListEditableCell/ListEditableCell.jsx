import { TableCell, TextField, Select, MenuItem } from '@mui/material'
import styles from './ListEditableCell.module.css'

const ListEditableCell = ({
  value,
  onChange,
  type = 'text',
  options = [],
  error = false,
  helperText = '',
  fullWidth = true,
  size = 'small',
}) => {
  const safeValue = value ?? ''

  return (
    <TableCell className={styles.editCell}>
      <div className={styles.inputWrapper}>
        {type === 'select' ? (
          <Select
            value={safeValue}
            onChange={onChange}
            size={size}
            fullWidth={fullWidth}
          >
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        ) : (
          <TextField
            type={type}
            value={safeValue}
            onChange={onChange}
            size={size}
            error={error}
            fullWidth={fullWidth}
          />
        )}
        {error && <div className={styles.helperText}>{helperText}</div>}
      </div>
    </TableCell>
  )
}

export default ListEditableCell
