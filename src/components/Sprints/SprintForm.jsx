import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { addSprint } from '../../redux/slices/sprintsSlice.js'

import AddButton from '../PrimaryButton/PrimaryButton.jsx'
import FormField from '../FormField/FormField.jsx'
import styles from './SprintForm.module.css'
import {
  fetchReleaseVersions,
  selectReleaseVersions,
} from '../../redux/slices/releasesSlice.js'

const SprintForm = () => {
  const dispatch = useDispatch()
  const releaseVersions = useSelector(selectReleaseVersions)
  const [sprintData, setSprintData] = useState({
    title: '',
    description: '',
    releaseId: '',
    startDate: '',
    endDate: '',
  })

  useEffect(() => {
    dispatch(fetchReleaseVersions())
  }, [dispatch])

  const handleSubmit = (e) => {
    e.preventDefault()

    const { title, description, releaseId, startDate, endDate } = sprintData

    if (title && description && releaseId && startDate && endDate) {
      const sprintDto = {
        title,
        description,
        releaseId: parseInt(releaseId),
        startDate,
        endDate,
      }

      dispatch(
        addSprint({
          ...sprintDto,
          releaseId: parseInt(releaseId),
        })
      )

      setSprintData({
        title: '',
        description: '',
        releaseId: '',
        startDate: '',
        endDate: '',
      })
    }
  }

  const handleChange = (field) => (e) => {
    setSprintData({
      ...sprintData,
      [field]: e.target.value,
    })
  }

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit}>
          <FormField
            label="Title"
            type="text"
            value={sprintData.title}
            onChange={handleChange('title')}
            required
            maxLength="256"
            placeholder=""
          />
          <FormField
            label="Description"
            type="text"
            value={sprintData.description}
            onChange={handleChange('description')}
            required
            maxLength="256"
            placeholder=""
          />
          <FormField
            label="Release"
            type="select"
            value={sprintData.releaseId}
            onChange={handleChange('releaseId')}
            required
            options={releaseVersions.map((v) => ({
              value: v.id,
              label: v.version,
            }))}
            placeholder="Select Release"
          />

          <FormField
            label="Start Date"
            type="date"
            value={sprintData.startDate}
            onChange={handleChange('startDate')}
            maxLength="256"
          />
          <FormField
            label="End Date"
            type="date"
            value={sprintData.endDate}
            onChange={handleChange('endDate')}
            maxLength="256"
          />
          <AddButton type="submit" buttonName={'Create Sprint'} />
        </form>
      </div>
    </div>
  )
}

export default SprintForm
