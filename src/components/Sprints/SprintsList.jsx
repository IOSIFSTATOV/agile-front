import { useSelector, useDispatch } from 'react-redux'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from '@mui/material'
import { MdDeleteOutline } from 'react-icons/md'
import { FaRegEdit } from 'react-icons/fa'

import {
  deleteSprint,
  fetchSprints,
  selectSprints,
  updateSprint,
} from '../../redux/slices/sprintsSlice'
import { useEffect, useState } from 'react'
import ListEditableCell from '../ListEditableCell/ListEditableCell'
import styles from './SprintsList.module.css'
import {
  fetchReleaseVersions,
  selectReleaseVersions,
} from '../../redux/slices/releasesSlice'

const SprintsList = () => {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    releaseVersion: '',
    startDate: '',
    endDate: '',
  })

  const [errors, setErrors] = useState({})
  const sprints = useSelector(selectSprints)
  const releaseVersions = useSelector(selectReleaseVersions)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchSprints())
    dispatch(fetchReleaseVersions())
  }, [dispatch])

  const validate = () => {
    const newErrors = {}

    if (!editData.title.trim()) {
      newErrors.title = 'Title is required'
    }
    if (!editData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    if (editData.startDate && editData.endDate) {
      const start = new Date(editData.startDate)
      const end = new Date(editData.endDate)
      if (start > end) {
        newErrors.endDate = 'End date must be later than start date'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleDelete = (id) => {
    dispatch(deleteSprint(id))
  }

  const handleUpdate = (sprint) => {
    setEditingId(sprint.id)
    setEditData({
      title: sprint.title,
      description: sprint.description,
      releaseVersion: sprint.releaseVersion,
      startDate: sprint.startDate,
      endDate: sprint.endDate,
    })
    setErrors({})
  }

  const handleSave = () => {
    if (!validate()) return

    const releaseId = releaseVersions.find(
      (r) => r.version === editData.releaseVersion
    )?.id

    const sprintDto = {
      title: editData.title,
      description: editData.description,
      releaseId: releaseId,
      startDate: editData.startDate,
      endDate: editData.endDate,
    }

    dispatch(updateSprint({ id: editingId, sprintData: sprintDto }))
    setEditingId(null)
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditData({
      title: '',
      description: '',
      releaseVersion: '',
      startDate: '',
      endDate: '',
    })
    setErrors({})
  }

  if (!sprints?.length) return <p>No sprints yet</p>

  return (
    <div className={styles.container}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Descriptioon</TableCell>
              <TableCell>Release</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sprints.map((sprint) => (
              <TableRow key={sprint.id}>
                {editingId === sprint.id ? (
                  <>
                    <ListEditableCell
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                      size="small"
                      error={!!errors.title}
                      helperText={errors.title}
                      fullWidth
                    />
                    <ListEditableCell
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          description: e.target.value,
                        })
                      }
                      size="small"
                      error={!!errors.description}
                      helperText={errors.description}
                      fullWidth
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.releaseVersion}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          releaseVersion: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: '', label: '— Select release —' },
                        ...releaseVersions.map((v) => ({
                          value: v.version,
                          label: v.version,
                        })),
                      ]}
                    />

                    <ListEditableCell
                      type="date"
                      value={editData.startDate}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          startDate: e.target.value,
                        })
                      }
                      size="small"
                      error={!!errors.startDate}
                      helperText={errors.startDate}
                      fullWidth
                    />
                    <ListEditableCell
                      type="date"
                      value={editData.endDate}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          endDate: e.target.value,
                        })
                      }
                      size="small"
                      error={!!errors.endDate}
                      helperText={errors.endDate}
                      fullWidth
                    />
                    <TableCell>
                      <div className={styles.actionsWrapper}>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          onClick={handleSave}
                          disabled={Object.keys(errors).length > 0}
                        >
                          Save
                        </Button>
                        <Button
                          variant="outlined"
                          color="inherit"
                          size="small"
                          onClick={handleCancel}
                        >
                          Cancel
                        </Button>
                      </div>
                    </TableCell>
                  </>
                ) : (
                  <>
                    {/* обычный режим: текст */}
                    <TableCell>{sprint.title}</TableCell>
                    <TableCell>{sprint.description}</TableCell>
                    <TableCell>{sprint.releaseVersion}</TableCell>
                    <TableCell>{sprint.startDate}</TableCell>
                    <TableCell>{sprint.endDate}</TableCell>
                    <TableCell>
                      <div className={styles.actionsWrapper}>
                        <FaRegEdit
                          onClick={() => handleUpdate(sprint)}
                          className={styles.icon}
                        />
                        <MdDeleteOutline
                          onClick={() => handleDelete(sprint.id)}
                          className={styles.icon}
                        />
                      </div>
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default SprintsList
