import React, { useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Switch,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Divider,
} from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LanguageIcon from '@mui/icons-material/Language'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { useThemeMode } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { updateProfile } from '../services/verifyService.js'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'hi', label: 'Hindi' },
]

export default function Settings() {
  const { mode, toggleMode } = useThemeMode()
  const { user, updateLocalUser } = useAuth()
  const [language, setLanguage] = useState(user?.settings?.language || 'en')
  const [notifications, setNotifications] = useState(
    user?.settings?.notifications_enabled ?? true
  )
  const [success, setSuccess] = useState('')

  const persist = async (fields) => {
    try {
      await updateProfile(fields)
      updateLocalUser({ settings: { ...user?.settings, ...fields } })
      setSuccess('Settings saved.')
      setTimeout(() => setSuccess(''), 2000)
    } catch (err) {
      // silently ignore for settings toggles
    }
  }

  const handleLanguageChange = (e) => {
    const value = e.target.value
    setLanguage(value)
    persist({ language: value })
  }

  const handleNotificationsToggle = () => {
    const value = !notifications
    setNotifications(value)
    persist({ notifications_enabled: value })
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={0.5}>
        Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Customize your TruthLens experience.
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Card>
        <CardContent>
          <Stack spacing={3}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <DarkModeIcon color="secondary" />
                <Box>
                  <Typography variant="body1" fontWeight={600}>Dark Mode</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Toggle between light and dark theme.
                  </Typography>
                </Box>
              </Stack>
              <Switch checked={mode === 'dark'} onChange={toggleMode} />
            </Stack>

            <Divider />

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <LanguageIcon color="secondary" />
                <Box>
                  <Typography variant="body1" fontWeight={600}>Language</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Choose your preferred interface language.
                  </Typography>
                </Box>
              </Stack>
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel>Language</InputLabel>
                <Select value={language} label="Language" onChange={handleLanguageChange}>
                  {LANGUAGES.map((lang) => (
                    <MenuItem key={lang.code} value={lang.code}>
                      {lang.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            <Divider />

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <NotificationsIcon color="secondary" />
                <Box>
                  <Typography variant="body1" fontWeight={600}>Notifications</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Receive email updates about your verification activity.
                  </Typography>
                </Box>
              </Stack>
              <Switch checked={notifications} onChange={handleNotificationsToggle} />
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}
