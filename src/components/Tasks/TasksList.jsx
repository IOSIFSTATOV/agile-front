import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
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

import ListEditableCell from '../ListEditableCell/ListEditableCell'
import styles from './TasksList.module.css'
import {
  deleteTask,
  fetchTasks,
  selectTasks,
  updateTask,
} from '../../redux/slices/taskSlice'
import {
  fetchSprintTitles,
  selectSprintTitles,
} from '../../redux/slices/sprintsSlice'

const TasksList = () => {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({
    title: '',
    type: '',
    priority: '',
    sprintTitle: '',
    status: '',
    assignee: '',
    reporter: '',
    comments: '',
  })
  const [errors, setErrors] = useState({})

  const tasks = useSelector(selectTasks)
  const sprintTitles = useSelector(selectSprintTitles)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchTasks())
    dispatch(fetchSprintTitles())
  }, [dispatch])

  const validate = () => {
    const newErrors = {}

    if (!editData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!editData.sprintTitle.trim()) {
      newErrors.description = 'Sprint is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleDelete = (id) => {
    dispatch(deleteTask(id))
  }

  const handleUpdate = (task) => {
    setEditingId(task.id)
    setEditData({
      title: task.title,
      type: task.type,
      priority: task.priority,
      sprintTitle: task.sprintTitle,
      status: task.status,
      assignee: task.assignee,
      reporter: task.reporter,
      comments: task.comments,
    })
    setErrors({})
  }

  const handleSave = () => {
    if (!validate()) return
    dispatch(updateTask({ id: editingId, ...editData }))
    setEditingId(null)
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditData({
      title: '',
      type: '',
      priority: '',
      sprintTitle: '',
      status: '',
      assignee: '',
      reporter: '',
      comments: '',
    })
    setErrors({})
  }

  if (!tasks?.length) return <p>No tasks yet</p>

  return (
    <div className={styles.container}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Sprint</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Assignee </TableCell>
              <TableCell>Reporter </TableCell>
              <TableCell>Comments</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                {editingId === task.id ? (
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
                      type="select"
                      value={editData.type}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          type: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: 'Task', label: 'Task' },
                        { value: 'Bug', label: 'Bug' },
                      ]}
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.priority}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          priority: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: 'Very high', label: 'Very high' },
                        { value: 'High', label: 'High' },
                        { value: 'Normal', label: 'Normal' },
                        { value: 'Low', label: 'Low' },
                        { value: 'Very low', label: 'Very low' },
                      ]}
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.sprintTitle}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          sprintTitle: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: '', label: '— Select sprint —' },
                        ...sprintTitles.map((v) => ({
                          value: v.title,
                          label: v.title,
                        })),
                      ]}
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.status}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          status: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: 'Open', label: 'Open' },
                        { value: 'Working', label: 'Working' },
                        { value: 'Ready for test ', label: 'Ready for test' },
                        { value: 'Test', label: 'Test' },
                        { value: 'Staging', label: 'Staging' },
                        { value: 'Production', label: 'Production' },
                        { value: 'Finished', label: 'Finished' },
                      ]}
                    />

                    <ListEditableCell
                      type="select"
                      value={editData.assignee}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          assignee: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: 'Iosif Statov', label: 'Iosif Statov' },
                        {
                          value: 'Dumitras Panainte',
                          label: 'Dumitras Panainte',
                        },
                        {
                          value: 'Trofim Verebcean',
                          label: 'Trofim Verebcean',
                        },
                      ]}
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.reporter}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          reporter: e.target.value,
                        })
                      }
                      size="small"
                      fullWidth
                      options={[
                        { value: 'Iosif Statov', label: 'Iosif Statov' },
                        {
                          value: 'Dumitras Panainte',
                          label: 'Dumitras Panainte',
                        },
                        {
                          value: 'Trofim Verebcean',
                          label: 'Trofim Verebcean',
                        },
                      ]}
                    />

                    <ListEditableCell
                      value={editData.comments}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          comments: e.target.value,
                        })
                      }
                      size="small"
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
                    <TableCell>{task.title}</TableCell>
                    <TableCell>{task.type}</TableCell>
                    <TableCell>{task.priority}</TableCell>
                    <TableCell>{task.sprintTitle}</TableCell>
                    <TableCell>{task.status}</TableCell>
                    <TableCell>{task.assignee}</TableCell>
                    <TableCell>{task.reporter}</TableCell>
                    <TableCell>{task.comments}</TableCell>
                    <TableCell>
                      <div className={styles.actionsWrapper}>
                        <FaRegEdit
                          onClick={() => handleUpdate(task)}
                          className={styles.icon}
                        />
                        <MdDeleteOutline
                          onClick={() => handleDelete(task.id)}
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

export default TasksList
