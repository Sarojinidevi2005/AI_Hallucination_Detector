import React from 'react'
import { Box, Container, Grid, Typography, Stack, IconButton, Divider } from '@mui/material'
import VerifiedIcon from '@mui/icons-material/Verified'
import GitHubIcon from '@mui/icons-material/GitHub'
import TwitterIcon from '@mui/icons-material/Twitter'
import LinkedInIcon from '@mui/icons-material/LinkedIn'

export default function PublicFooter() {
  return (
    <Box sx={{ borderTop: '1px solid rgba(124,58,237,0.15)', pt: 6, pb: 4, mt: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <VerifiedIcon sx={{ color: '#7c3aed' }} />
              <Typography variant="h6" fontWeight={700}>
                Truth<span className="gradient-text">Lens</span>
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
              AI-powered hallucination detection that cross-checks every answer against
              trusted, real-world sources — so you can trust what you read.
            </Typography>
            <Stack direction="row" spacing={1} mt={2}>
              <IconButton size="small"><GitHubIcon fontSize="small" /></IconButton>
              <IconButton size="small"><TwitterIcon fontSize="small" /></IconButton>
              <IconButton size="small"><LinkedInIcon fontSize="small" /></IconButton>
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight={700} mb={1.5}>Product</Typography>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary" component="a" href="#features" sx={{ textDecoration: 'none', color: 'inherit' }}>Features</Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="#pricing" sx={{ textDecoration: 'none', color: 'inherit' }}>Pricing</Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="#faq" sx={{ textDecoration: 'none', color: 'inherit' }}>FAQ</Typography>
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight={700} mb={1.5}>Company</Typography>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">About</Typography>
              <Typography variant="body2" color="text.secondary">Blog</Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="#contact" sx={{ textDecoration: 'none', color: 'inherit' }}>Contact</Typography>
            </Stack>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" fontWeight={700} mb={1.5}>Legal</Typography>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">Privacy Policy</Typography>
              <Typography variant="body2" color="text.secondary">Terms of Service</Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, opacity: 0.2 }} />

        <Typography variant="body2" color="text.secondary" textAlign="center">
          © {new Date().getFullYear()} TruthLens. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}
