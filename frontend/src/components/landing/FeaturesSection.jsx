import React from 'react'
import { Box, Container, Grid, Typography, Card, CardContent } from '@mui/material'
import { motion } from 'framer-motion'
import FactCheckIcon from '@mui/icons-material/FactCheck'
import InsightsIcon from '@mui/icons-material/Insights'
import SourceIcon from '@mui/icons-material/Source'
import SpeedIcon from '@mui/icons-material/Speed'
import HistoryIcon from '@mui/icons-material/History'
import DownloadIcon from '@mui/icons-material/Download'

const features = [
  {
    icon: <FactCheckIcon fontSize="large" />,
    title: 'Claim-Level Verification',
    desc: 'Every sentence is broken into atomic factual claims and checked independently — not just a single overall guess.',
  },
  {
    icon: <SourceIcon fontSize="large" />,
    title: 'Five Trusted Sources',
    desc: 'Wikipedia, Wikidata, Crossref, live News API, and DuckDuckGo web search are queried in parallel for evidence.',
  },
  {
    icon: <InsightsIcon fontSize="large" />,
    title: 'Trust & Confidence Scores',
    desc: 'Get a transparent, numeric trust score and confidence rating for every answer, backed by a clear explanation.',
  },
  {
    icon: <SpeedIcon fontSize="large" />,
    title: 'Real-Time Results',
    desc: 'Powered by Gemini 2.5 Flash for fast claim extraction and judgement — results in seconds, not minutes.',
  },
  {
    icon: <HistoryIcon fontSize="large" />,
    title: 'Full History & Analytics',
    desc: 'Track every question you have verified, search past results, and see your hallucination trends over time.',
  },
  {
    icon: <DownloadIcon fontSize="large" />,
    title: 'Export Anywhere',
    desc: 'Download a polished PDF report or raw JSON export for any verification — perfect for audits and research.',
  },
]

export default function FeaturesSection() {
  return (
    <Box id="features" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            FEATURES
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
            Everything you need to <span className="gradient-text">trust AI again</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
            A complete fact-verification pipeline built for researchers, journalists,
            students, and anyone who needs AI answers they can rely on.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {features.map((feature, idx) => (
            <Grid item xs={12} sm={6} md={4} key={feature.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    p: 1,
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 20px 40px rgba(124,58,237,0.18)',
                    },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        color: '#a855f7',
                        background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(236,72,153,0.15))',
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" fontWeight={700} mb={1}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.desc}
                    </Typography>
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
