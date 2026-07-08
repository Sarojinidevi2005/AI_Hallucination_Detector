import React, { useEffect, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Avatar,
  Alert,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
} from '../services/verifyService.js'

export default function Profile() {
  const { user, updateLocalUser, logout } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [plan, setPlan] = useState(user?.plan || 'free')
  const [memberSince, setMemberSince] = useState('')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const [nameSuccess, setNameSuccess] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')
  const [error, setError] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  useEffect(() => {
    getProfile()
      .then((data) => {
        setName(data.name)
        setEmail(data.email)
        setPlan(data.plan)
        setMemberSince(data.created_at)
      })
      .catch(() => {})
  }, [])

  const handleUpdateName = async (e) => {
    e.preventDefault()
    setError('')
    setNameSuccess('')
    try {
      const updated = await updateProfile({ name })
      updateLocalUser({ name: updated.name })
      setNameSuccess('Name updated successfully.')
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to update profile.')
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setError('')
    setPasswordSuccess('')
    try {
      await changePassword(currentPassword, newPassword)
      setPasswordSuccess('Password updated successfully.')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to change password.')
    }
  }

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount()
      await logout()
      navigate('/')
    } catch (err) {
      setError('Failed to delete account.')
      setDeleteDialogOpen(false)
    }
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={0.5}>
        Profile
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Manage your account details and security settings.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center" mb={3}>
            <Avatar sx={{ width: 64, height: 64, background: 'linear-gradient(135deg, #6366f1, #a855f7)', fontSize: 28 }}>
              {name?.[0]?.toUpperCase() || 'U'}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={700}>{name}</Typography>
              <Typography variant="body2" color="text.secondary">{email}</Typography>
              <Chip label={plan.toUpperCase()} size="small" sx={{ mt: 0.5 }} color="secondary" />
            </Box>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {nameSuccess && <Alert severity="success" sx={{ mb: 2 }}>{nameSuccess}</Alert>}

          <Box component="form" onSubmit={handleUpdateName}>
            <Stack spacing={2} maxWidth={420}>
              <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
              <TextField label="Email Address" value={email} fullWidth disabled helperText="Email cannot be changed." />
              <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start', background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                Save Changes
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Change Password
          </Typography>
          {passwordSuccess && <Alert severity="success" sx={{ mb: 2 }}>{passwordSuccess}</Alert>}
          <Box component="form" onSubmit={handleChangePassword}>
            <Stack spacing={2} maxWidth={420}>
              <TextField
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                fullWidth
              />
              <TextField
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                fullWidth
                helperText="At least 6 characters"
              />
              <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start', background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                Update Password
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ border: '1px solid rgba(239,68,68,0.3)' }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} color="error" mb={1}>
            Danger Zone
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Permanently delete your account and all associated verification history. This action cannot be undone.
          </Typography>
          <Button variant="outlined" color="error" onClick={() => setDeleteDialogOpen(true)}>
            Delete Account
          </Button>
        </CardContent>
      </Card>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete your account?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            This will permanently delete your account and all verification history. This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDeleteAccount}>
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
