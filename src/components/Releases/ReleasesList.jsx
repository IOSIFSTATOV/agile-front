import React, { useEffect, useState } from 'react'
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
  fetchReleases,
  deleteRelease,
  updateRelease,
  selectReleases,
} from '../../redux/slices/releasesSlice'
import ListEditableCell from '../ListEditableCell/ListEditableCell'
import styles from './ReleasesList.module.css'

const ReleasesList = () => {
  const releases = useSelector(selectReleases)
  const dispatch = useDispatch()

  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({
    title: '',
    version: '',
    description: '',
    status: '',
    startDate: '',
    endDate: '',
  })

  useEffect(() => {
    dispatch(fetchReleases())
  }, [dispatch])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this release?')) return
    await dispatch(deleteRelease(id))
    dispatch(fetchReleases())
  }

  const handleEdit = (release) => {
    setEditingId(release.id)
    setEditData({ ...release })
  }

  const handleSave = async () => {
    await dispatch(updateRelease({ id: editingId, ...editData })).unwrap()
    setEditingId(null)
    dispatch(fetchReleases())
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditData({
      title: '',
      version: '',
      description: '',
      status: '',
      startDate: '',
      endDate: '',
    })
  }

  if (!releases?.length) return <p>No releases yet</p>

  return (
    <div className={styles.container}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Version</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>Release Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {releases.map((release) => (
              <TableRow key={release.id}>
                {editingId === release.id ? (
                  <>
                    <ListEditableCell
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                    />
                    <ListEditableCell
                      value={editData.version}
                      onChange={(e) =>
                        setEditData({ ...editData, version: e.target.value })
                      }
                    />
                    <ListEditableCell
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          description: e.target.value,
                        })
                      }
                    />
                    <ListEditableCell
                      type="select"
                      value={editData.status}
                      onChange={(e) =>
                        setEditData({ ...editData, status: e.target.value })
                      }
                      options={[
                        { value: 'UNRELEASED', label: 'Unreleased' },
                        { value: 'IN_PROGRESS', label: 'In Progress' },
                        { value: 'RELEASED', label: 'Released' },
                      ]}
                    />
                    <ListEditableCell
                      type="date"
                      value={editData.startDate}
                      onChange={(e) =>
                        setEditData({ ...editData, startDate: e.target.value })
                      }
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
                    />
                    <TableCell>
                      <div className={styles.actionsWrapper}>
                        <Button
                          onClick={handleSave}
                          size="small"
                          color="success"
                          variant="contained"
                        >
                          Save
                        </Button>
                        <Button
                          onClick={handleCancel}
                          size="small"
                          color="inherit"
                          variant="outlined"
                        >
                          Cancel
                        </Button>
                      </div>
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell>{release.title}</TableCell>
                    <TableCell>{release.version}</TableCell>
                    <TableCell>{release.description}</TableCell>
                    <TableCell>{release.status}</TableCell>
                    <TableCell>{release.startDate}</TableCell>
                    <TableCell>{release.endDate}</TableCell>
                    <TableCell>
                      <div className={styles.actionsWrapper}>
                        <FaRegEdit
                          onClick={() => handleEdit(release)}
                          className={styles.icon}
                        />
                        <MdDeleteOutline
                          onClick={() => handleDelete(release.id)}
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

export default ReleasesList
