import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { addTask } from '../../redux/slices/taskSlice.js'
import AddButton from '../PrimaryButton/PrimaryButton.jsx'
import FormField from '../FormField/FormField.jsx'
import styles from './TaskForm.module.css'
import {
  fetchSprintTitles,
  selectSprintTitles,
} from '../../redux/slices/sprintsSlice.js'

const TaskForm = () => {
  const dispatch = useDispatch()
  const sprintTitles = useSelector(selectSprintTitles)
  const [taskData, setTaskData] = useState({
    title: '',
    type: '',
    priority: 'Normal',
    sprintId: '',
    status: 'Open',
    assignee: 'None',
    reporter: '',
    comments: '',
  })

  useEffect(() => {
    dispatch(fetchSprintTitles())
  }, [dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()

    const {
      title,
      type,
      priority,
      sprintId,
      status,
      assignee,
      reporter,
      comments,
    } = taskData

    if (
      title &&
      type &&
      priority &&
      sprintId &&
      status &&
      assignee &&
      reporter &&
      comments
    ) {
      const taskDto = {
        title,
        type,
        priority,
        sprintId: parseInt(sprintId),
        status,
        assignee,
        reporter,
        comments,
      }

      dispatch(addTask({ taskData: taskDto }))

      setTaskData({
        title: '',
        type: '',
        priority: 'Normal',
        sprintId: '',
        status: 'Open',
        assignee: 'None',
        reporter: '',
        comments: '',
      })
    }
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value

    if (field === 'reporter') {
      setTaskData((prev) => ({
        ...prev,
        reporter: value,
        assignee: value,
      }))
    } else {
      setTaskData((prev) => ({
        ...prev,
        [field]: value,
      }))
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit}>
          <FormField
            label="Title"
            type="text"
            value={taskData.title}
            onChange={handleChange('title')}
            required
            maxLength="256"
            placeholder=""
          />

          <FormField
            label="Type"
            type="select"
            value={taskData.type}
            onChange={handleChange('type')}
            required
            options={[
              { value: 'Task', label: 'Task' },
              { value: 'Bug', label: 'Bug' },
            ]}
            placeholder=""
          />

          <FormField
            label="Sprint"
            type="select"
            value={taskData.sprintId}
            onChange={handleChange('sprintId')}
            required
            options={sprintTitles.map((v) => ({
              value: v.id,
              label: v.title,
            }))}
            placeholder="Select Sprint"
          />

          <FormField
            label="Reporter"
            type="select"
            value={taskData.reporter}
            onChange={handleChange('reporter')}
            required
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
            placeholder="Select Reporter"
          />

          <FormField
            label="Comments"
            type="text"
            value={taskData.comments}
            onChange={handleChange('comments')}
            required
            maxLength="256"
            placeholder=""
          />

          <AddButton type="submit" buttonName={'Create Task'} />
        </form>
      </div>
    </div>
  )
}

export default TaskForm
