import React from 'react'
import { Box, Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 3,
      }}
    >
      <Typography variant="h1" className="gradient-text" sx={{ fontSize: '6rem', fontWeight: 800 }}>
        404
      </Typography>
      <Typography variant="h5" fontWeight={600} mb={1}>
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Button
        variant="contained"
        onClick={() => navigate('/')}
        sx={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
      >
        Back to Home
      </Button>
    </Box>
  )
}
