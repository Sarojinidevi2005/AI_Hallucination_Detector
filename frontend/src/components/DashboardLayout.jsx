import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  Avatar,
  Stack,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import LogoutIcon from '@mui/icons-material/Logout'
import PersonIcon from '@mui/icons-material/Person'
import DashboardSidebar, { DRAWER_WIDTH } from './DashboardSidebar.jsx'
import { useThemeMode } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function DashboardLayout() {
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const { mode, toggleMode } = useThemeMode()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <DashboardSidebar
        variant={isDesktop ? 'permanent' : 'temporary'}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box sx={{ flexGrow: 1, minHeight: '100vh', width: { md: `calc(100% - ${DRAWER_WIDTH}px)` } }}>
        <AppBar
          position="sticky"
          elevation={0}
          color="transparent"
          className="glass-panel"
          sx={{
            borderBottom: '1px solid rgba(124,58,237,0.1)',
            background: mode === 'dark' ? 'rgba(11,11,22,0.7)' : 'rgba(255,255,255,0.7)',
          }}
        >
          <Toolbar>
            {!isDesktop && (
              <IconButton onClick={() => setMobileOpen(true)} sx={{ mr: 1 }}>
                <MenuIcon />
              </IconButton>
            )}
            <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
              Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''} 👋
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton onClick={toggleMode}>
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                <Avatar
                  sx={{ width: 34, height: 34, background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                >
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    navigate('/dashboard/profile')
                  }}
                >
                  <PersonIcon fontSize="small" sx={{ mr: 1.5 }} /> Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <LogoutIcon fontSize="small" sx={{ mr: 1.5 }} /> Logout
                </MenuItem>
              </Menu>
            </Stack>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
