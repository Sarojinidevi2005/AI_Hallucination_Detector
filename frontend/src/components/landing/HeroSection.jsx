import React from 'react'
import { Box, Container, Typography, Button, Stack, Chip } from '@mui/material'
import { motion } from 'framer-motion'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import PlayCircleIcon from '@mui/icons-material/PlayCircleOutline'
import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        pt: { xs: 16, md: 22 },
        pb: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 20% 20%, rgba(124,58,237,0.18), transparent 45%), radial-gradient(circle at 80% 10%, rgba(236,72,153,0.15), transparent 40%)',
      }}
    >
      <Box
        className="float-anim"
        sx={{
          position: 'absolute',
          top: '10%',
          right: '8%',
          width: 260,
          height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)',
          filter: 'blur(20px)',
          display: { xs: 'none', md: 'block' },
        }}
      />
      <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Chip
            label="Powered by Groq"
            sx={{
              mb: 3,
              px: 1,
              fontWeight: 600,
              background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(236,72,153,0.15))',
              border: '1px solid rgba(124,58,237,0.3)',
            }}
          />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' }, mb: 2, lineHeight: 1.15 }}>
            Stop trusting AI answers blindly.{' '}
            <span className="gradient-text">Verify them instantly.</span>
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 5, maxWidth: 640, mx: 'auto', fontWeight: 400 }}>
            TruthLens extracts every factual claim an AI makes, cross-checks it against
            Wikipedia, Wikidata, Crossref, live news, and the web — then gives you a
            transparent trust score you can actually rely on.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/register')}
              sx={{
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                boxShadow: '0 10px 30px rgba(124,58,237,0.4)',
                py: 1.5,
                px: 4,
                fontSize: '1rem',
              }}
            >
              Start Verifying Free
            </Button>
            <Button size="large" variant="outlined" startIcon={<PlayCircleIcon />} sx={{ py: 1.5, px: 4 }}>
              Watch Demo
            </Button>
          </Stack>
        </motion.div>
      </Container>
    </Box>
  )
}
