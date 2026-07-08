import React from 'react'
import { Box, Container, Grid, Typography, Card, CardContent, Button, Stack, Chip } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/ month',
    description: 'Perfect for trying out fact verification.',
    features: ['20 verifications / month', 'Basic trust score', '3 trusted sources', 'History (last 10 items)'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/ month',
    description: 'For power users, researchers, and journalists.',
    features: [
      'Unlimited verifications',
      'All 5 trusted sources',
      'Full analytics dashboard',
      'PDF & JSON export',
      'Priority processing speed',
    ],
    highlighted: true,
  },
  {
    name: 'Team',
    price: '$49',
    period: '/ month',
    description: 'Built for teams and organizations at scale.',
    features: [
      'Everything in Pro',
      'Up to 10 team members',
      'Shared history workspace',
      'API access',
      'Dedicated support',
    ],
    highlighted: false,
  },
]

export default function PricingSection() {
  const navigate = useNavigate()

  return (
    <Box id="pricing" sx={{ py: { xs: 8, md: 12 }, background: 'rgba(124,58,237,0.03)' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            PRICING
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
            Simple, <span className="gradient-text">transparent</span> pricing
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Start free. Upgrade whenever you need more verifications.
          </Typography>
        </Box>

        <Grid container spacing={3} alignItems="stretch">
          {plans.map((plan, idx) => (
            <Grid item xs={12} md={4} key={plan.name}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ height: '100%' }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    border: plan.highlighted ? '2px solid #a855f7' : undefined,
                    transform: plan.highlighted ? { md: 'scale(1.05)' } : 'none',
                    boxShadow: plan.highlighted ? '0 20px 50px rgba(124,58,237,0.3)' : undefined,
                  }}
                >
                  {plan.highlighted && (
                    <Chip
                      label="MOST POPULAR"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: -14,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                        color: 'white',
                        fontWeight: 700,
                      }}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 4 }}>
                    <Typography variant="h6" fontWeight={700}>{plan.name}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', my: 2 }}>
                      <Typography variant="h3" fontWeight={800}>{plan.price}</Typography>
                      <Typography variant="body1" color="text.secondary" ml={0.5}>{plan.period}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                      {plan.description}
                    </Typography>

                    <Stack spacing={1.5} sx={{ flexGrow: 1, mb: 3 }}>
                      {plan.features.map((feature) => (
                        <Stack direction="row" spacing={1} alignItems="center" key={feature}>
                          <CheckCircleIcon fontSize="small" color="secondary" />
                          <Typography variant="body2">{feature}</Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Button
                      fullWidth
                      variant={plan.highlighted ? 'contained' : 'outlined'}
                      size="large"
                      onClick={() => navigate('/register')}
                      sx={
                        plan.highlighted
                          ? { background: 'linear-gradient(135deg, #6366f1, #a855f7)' }
                          : {}
                      }
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
