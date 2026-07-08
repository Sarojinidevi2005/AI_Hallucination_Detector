import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  Stack,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import VerifiedIcon from '@mui/icons-material/Verified'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useThemeMode } from '../context/ThemeContext.jsx'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function PublicNavbar() {
  const { mode, toggleMode } = useThemeMode()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const scrolled = useScrollTrigger({ threshold: 20, disableHysteresis: true })

  return (
    <AppBar
      position="fixed"
      elevation={0}
      className="glass-panel"
      sx={{
        background: scrolled
          ? mode === 'dark'
            ? 'rgba(11,11,22,0.75)'
            : 'rgba(255,255,255,0.75)'
          : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(124,58,237,0.15)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', py: 1 }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ cursor: 'pointer', flexGrow: 1 }}
          onClick={() => navigate('/')}
        >
          <VerifiedIcon sx={{ color: '#7c3aed', fontSize: 30 }} />
          <Typography variant="h6" fontWeight={700}>
            Truth<span className="gradient-text">Lens</span>
          </Typography>
        </Stack>

        <Stack direction="row" spacing={3} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
          {navLinks.map((link) => (
            <Button key={link.label} href={link.href} color="inherit" sx={{ fontWeight: 500 }}>
              {link.label}
            </Button>
          ))}
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ ml: 3 }}>
          <IconButton onClick={toggleMode} color="inherit">
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Button
            variant="text"
            onClick={() => navigate('/login')}
            sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Log In
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/register')}
            sx={{
              background: 'linear-gradient(135deg, #6366f1, #a855f7)',
              boxShadow: '0 8px 24px rgba(124,58,237,0.35)',
              display: { xs: 'none', sm: 'inline-flex' },
            }}
          >
            Get Started
          </Button>
          <IconButton
            color="inherit"
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Stack>
      </Toolbar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="presentation" onClick={() => setDrawerOpen(false)}>
          <List>
            {navLinks.map((link) => (
              <ListItemButton key={link.label} component="a" href={link.href}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
            <ListItemButton component={RouterLink} to="/login">
              <ListItemText primary="Log In" />
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/register">
              <ListItemText primary="Get Started" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
