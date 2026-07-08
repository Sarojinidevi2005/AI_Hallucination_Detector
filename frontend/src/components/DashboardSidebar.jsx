import React from 'react'
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Stack,
  Divider,
  Avatar,
} from '@mui/material'
import { NavLink, useLocation } from 'react-router-dom'
import VerifiedIcon from '@mui/icons-material/Verified'
import DashboardIcon from '@mui/icons-material/DashboardOutlined'
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswerOutlined'
import HistoryIcon from '@mui/icons-material/HistoryOutlined'
import BarChartIcon from '@mui/icons-material/BarChartOutlined'
import PersonIcon from '@mui/icons-material/PersonOutlined'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'
import { useAuth } from '../context/AuthContext.jsx'

export const DRAWER_WIDTH = 260

const navItems = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'Ask AI', icon: <QuestionAnswerIcon />, path: '/dashboard/ask' },
  { label: 'History', icon: <HistoryIcon />, path: '/dashboard/history' },
  { label: 'Analytics', icon: <BarChartIcon />, path: '/dashboard/analytics' },
  { label: 'Profile', icon: <PersonIcon />, path: '/dashboard/profile' },
  { label: 'Settings', icon: <SettingsIcon />, path: '/dashboard/settings' },
]

export default function DashboardSidebar({ mobileOpen, onClose, variant }) {
  const location = useLocation()
  const { user } = useAuth()

  const content = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ px: 3, py: 3 }}>
        <VerifiedIcon sx={{ color: '#7c3aed', fontSize: 28 }} />
        <Typography variant="h6" fontWeight={700}>
          Truth<span className="gradient-text">Lens</span>
        </Typography>
      </Stack>

      <Divider sx={{ opacity: 0.15 }} />

      <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={onClose}
              sx={{
                borderRadius: 2.5,
                mb: 0.5,
                color: isActive ? '#fff' : 'text.primary',
                background: isActive ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
                '&:hover': {
                  background: isActive
                    ? 'linear-gradient(135deg, #6366f1, #a855f7)'
                    : 'rgba(124,58,237,0.08)',
                },
              }}
            >
              <ListItemIcon sx={{ color: isActive ? '#fff' : 'text.secondary', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItemButton>
          )
        })}
      </List>

      <Divider sx={{ opacity: 0.15 }} />

      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ p: 2.5 }}>
        <Avatar sx={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </Avatar>
        <Box sx={{ overflow: 'hidden' }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {user?.name || 'User'}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {user?.email || ''}
          </Typography>
        </Box>
      </Stack>
    </Box>
  )

  if (variant === 'permanent') {
    return (
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: '1px solid rgba(124,58,237,0.1)',
          },
        }}
      >
        {content}
      </Drawer>
    )
  }

  return (
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        [`& .MuiDrawer-paper`]: { width: DRAWER_WIDTH, boxSizing: 'border-box' },
      }}
    >
      {content}
    </Drawer>
  )
}
