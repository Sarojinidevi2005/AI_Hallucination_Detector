import React, { useEffect, useState } from 'react'
import { Box, Grid, Typography, Card, CardContent } from '@mui/material'
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer'
import VerifiedIcon from '@mui/icons-material/Verified'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import SpeedIcon from '@mui/icons-material/Speed'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'

import StatCard from '../components/StatCard.jsx'
import ClaimStatusPieChart from '../components/ClaimStatusPieChart.jsx'
import { CardSkeleton } from '../components/LoadingSkeleton.jsx'
import { getAnalytics } from '../services/verifyService.js'

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getAnalytics()
      .then((data) => {
        if (mounted) setAnalytics(data)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={0.5}>
        Analytics
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Deep insights into your fact-verification history and trends.
      </Typography>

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
            <StatCard icon={<QuestionAnswerIcon />} label="Total Questions" value={analytics?.total_questions ?? 0} color="#6366f1" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<VerifiedIcon />} label="Verified Claims" value={analytics?.verified_percentage ?? 0} suffix="%" color="#22c55e" delay={0.05} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<ErrorOutlineIcon />} label="Hallucinated Claims" value={analytics?.hallucinated_percentage ?? 0} suffix="%" color="#ef4444" delay={0.1} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<SpeedIcon />} label="Avg. Trust Score" value={analytics?.average_trust_score ?? 0} suffix="%" color="#a855f7" delay={0.15} />
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3} mt={0.5}>
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Usage Trend (Last 14 Days)
              </Typography>
              {loading ? (
                <CardSkeleton height={220} />
              ) : (
                <Box sx={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analytics?.daily_usage || []}>
                      <defs>
                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.5} />
                          <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="date" tickFormatter={(d) => d?.slice(5)} fontSize={12} />
                      <YAxis allowDecimals={false} fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="count" stroke="#7c3aed" fill="url(#colorUsage)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2} textAlign="center">
                Overall Claim Distribution
              </Typography>
              {loading ? (
                <CardSkeleton height={220} />
              ) : (
                <ClaimStatusPieChart
                  verified={analytics?.verified_percentage ?? 0}
                  partiallyVerified={analytics?.partially_verified_percentage ?? 0}
                  hallucinated={analytics?.hallucinated_percentage ?? 0}
                  unverifiable={
                    100 -
                    ((analytics?.verified_percentage ?? 0) +
                      (analytics?.partially_verified_percentage ?? 0) +
                      (analytics?.hallucinated_percentage ?? 0))
                  }
                />
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
