import React from 'react'
import { Box, Skeleton, Stack, Card, CardContent } from '@mui/material'

export function CardSkeleton({ height = 120 }) {
  return (
    <Card>
      <CardContent>
        <Skeleton variant="text" width="40%" height={24} />
        <Skeleton variant="text" width="70%" height={40} />
        <Skeleton variant="rectangular" height={height} sx={{ borderRadius: 2, mt: 1 }} />
      </CardContent>
    </Card>
  )
}

export function VerificationResultSkeleton() {
  return (
    <Stack spacing={2}>
      <Skeleton variant="rectangular" height={100} sx={{ borderRadius: 3 }} />
      <Stack direction="row" spacing={2}>
        <Skeleton variant="rectangular" width="100%" height={220} sx={{ borderRadius: 3 }} />
        <Skeleton variant="rectangular" width="100%" height={220} sx={{ borderRadius: 3 }} />
      </Stack>
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} variant="rectangular" height={110} sx={{ borderRadius: 3 }} />
      ))}
    </Stack>
  )
}

export function HistoryListSkeleton() {
  return (
    <Stack spacing={1.5}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Skeleton variant="circular" width={40} height={40} />
          <Box sx={{ flexGrow: 1 }}>
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
          </Box>
          <Skeleton variant="rectangular" width={80} height={32} sx={{ borderRadius: 2 }} />
        </Box>
      ))}
    </Stack>
  )
}
