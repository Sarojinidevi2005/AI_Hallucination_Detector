import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Box, Typography } from '@mui/material'

const STATUS_COLORS = {
  Verified: '#22c55e',
  'Partially Verified': '#f59e0b',
  Hallucinated: '#ef4444',
  Unverifiable: '#94a3b8',
}

export default function ClaimStatusPieChart({ verified = 0, partiallyVerified = 0, hallucinated = 0, unverifiable = 0 }) {
  const data = [
    { name: 'Verified', value: verified },
    { name: 'Partially Verified', value: partiallyVerified },
    { name: 'Hallucinated', value: hallucinated },
    { name: 'Unverifiable', value: unverifiable },
  ].filter((d) => d.value > 0)

  if (data.length === 0) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 260 }}>
        <Typography variant="body2" color="text.secondary">
          No claim data yet
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ width: '100%', height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} stroke="none" />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  )
}
