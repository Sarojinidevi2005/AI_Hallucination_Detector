import React, { useEffect, useState } from 'react'
import { Box, Grid, Typography, Card, CardContent, Button, Stack } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer'
import VerifiedIcon from '@mui/icons-material/Verified'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import SpeedIcon from '@mui/icons-material/Speed'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import StatCard from '../components/StatCard.jsx'
import { CardSkeleton } from '../components/LoadingSkeleton.jsx'
import { getAnalytics } from '../services/verifyService.js'

export default function DashboardHome() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    getAnalytics()
      .then((data) => {
        if (mounted) setAnalytics(data)
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} mb={4}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            An overview of your fact-verification activity.
          </Typography>
        </Box>
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate('/dashboard/ask')}
          sx={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
        >
          Ask a Question
        </Button>
      </Stack>

      {loading ? (
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <CardSkeleton height={20} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<QuestionAnswerIcon />}
              label="Total Questions"
              value={analytics?.total_questions ?? 0}
              color="#6366f1"
              delay={0}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<VerifiedIcon />}
              label="Verified"
              value={analytics?.verified_percentage ?? 0}
              suffix="%"
              color="#22c55e"
              delay={0.05}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<ErrorOutlineIcon />}
              label="Hallucinated"
              value={analytics?.hallucinated_percentage ?? 0}
              suffix="%"
              color="#ef4444"
              delay={0.1}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={<SpeedIcon />}
              label="Avg. Confidence"
              value={analytics?.average_confidence ?? 0}
              suffix="%"
              color="#a855f7"
              delay={0.15}
            />
          </Grid>
        </Grid>
      )}

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Daily Usage (Last 14 Days)
          </Typography>
          {loading ? (
            <CardSkeleton height={220} />
          ) : (
            <Box sx={{ width: '100%', height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.daily_usage || []}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(d) => d?.slice(5)}
                    fontSize={12}
                  />
                  <YAxis allowDecimals={false} fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}
