import React, { useState } from 'react'
import { Box, Container, Typography, Grid, TextField, Button, Stack, Card, Alert } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import ChatIcon from '@mui/icons-material/Chat'
import LocationOnIcon from '@mui/icons-material/LocationOn'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production this would call a /contact endpoint.
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 }, background: 'rgba(124,58,237,0.03)' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            CONTACT
          </Typography>
          <Typography variant="h3" sx={{ mt: 1 }}>
            Let's <span className="gradient-text">talk</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" mt={1}>
            Questions about TruthLens? Reach out and our team will get back to you.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              <Stack direction="row" spacing={2} alignItems="center">
                <EmailIcon color="secondary" />
                <Typography variant="body1">support@truthlens.ai</Typography>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <ChatIcon color="secondary" />
                <Typography variant="body1">Live chat available 9am–6pm ET</Typography>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <LocationOnIcon color="secondary" />
                <Typography variant="body1">San Francisco, CA</Typography>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={7}>
            <Card sx={{ p: 4 }}>
              {submitted && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Thanks for reaching out! We'll respond within 24 hours.
                </Alert>
              )}
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                  <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    fullWidth
                  />
                  <TextField
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    fullWidth
                    multiline
                    rows={4}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', alignSelf: 'flex-start' }}
                  >
                    Send Message
                  </Button>
                </Stack>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
