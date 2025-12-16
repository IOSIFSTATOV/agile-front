import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import {
  addRelease,
  fetchReleaseStatuses,
  selectReleaseStatuses,
  selectError,
  clearError,
} from '../../redux/slices/releasesSlice.js'
import FormField from '../FormField/FormField.jsx'
import PrimaryButton from '../PrimaryButton/PrimaryButton.jsx'
import styles from './ReleaseForm.module.css'

const ReleaseForm = () => {
  const dispatch = useDispatch()
  const releaseStatuses = useSelector(selectReleaseStatuses)
  const error = useSelector(selectError)

  const [releaseData, setReleaseData] = useState({
    title: '',
    version: '',
    description: '',
    status: '',
    startDate: '',
    endDate: '',
  })

  useEffect(() => {
    dispatch(fetchReleaseStatuses())
  }, [dispatch])

  useEffect(() => {
    if (error) {
      if (error?.message) alert(error.message)
      else alert(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleChange = (field) => (e) => {
    setReleaseData({ ...releaseData, [field]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await dispatch(addRelease(releaseData))

    if (addRelease.rejected.match(result)) return

    setReleaseData({
      title: '',
      version: '',
      description: '',
      status: '',
      startDate: '',
      endDate: '',
    })
  }

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit}>
          <FormField
            label="Title"
            type="text"
            value={releaseData.title}
            onChange={handleChange('title')}
            maxLength="256"
            placeholder=""
          />
          <FormField
            label="Version"
            type="text"
            value={releaseData.version}
            onChange={handleChange('version')}
            maxLength="256"
            placeholder=""
          />
          <FormField
            label="Description"
            type="text"
            value={releaseData.description}
            onChange={handleChange('description')}
            maxLength="256"
            placeholder=""
          />
          <FormField
            label="Status"
            type="select"
            value={releaseData.status}
            onChange={handleChange('status')}
            options={releaseStatuses.map((s) => ({
              value: s.name,
              label: s.name,
            }))}
          />
          <FormField
            label="Start Date"
            type="date"
            value={releaseData.startDate}
            onChange={handleChange('startDate')}
          />
          <FormField
            label="Release Date"
            type="date"
            value={releaseData.endDate}
            onChange={handleChange('endDate')}
          />
          <PrimaryButton type="submit" buttonName="Create Release" />
        </form>
      </div>
    </div>
  )
}

export default ReleaseForm
