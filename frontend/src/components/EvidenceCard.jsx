import React, { useState } from 'react'
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Collapse,
  IconButton,
  Box,
  Link,
  LinearProgress,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import HelpIcon from '@mui/icons-material/Help'
import WarningIcon from '@mui/icons-material/Warning'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { motion } from 'framer-motion'

const STATUS_CONFIG = {
  verified: { label: 'Verified', color: '#22c55e', icon: <CheckCircleIcon fontSize="small" /> },
  partially_verified: { label: 'Partially Verified', color: '#f59e0b', icon: <WarningIcon fontSize="small" /> },
  hallucinated: { label: 'Hallucinated', color: '#ef4444', icon: <ErrorIcon fontSize="small" /> },
  unverifiable: { label: 'Unverifiable', color: '#94a3b8', icon: <HelpIcon fontSize="small" /> },
}

export default function EvidenceCard({ claim, index }) {
  const [expanded, setExpanded] = useState(false)
  const config = STATUS_CONFIG[claim.status] || STATUS_CONFIG.unverifiable

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
    >
      <Card sx={{ mb: 2, borderLeft: `4px solid ${config.color}` }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="body1" fontWeight={600} mb={1}>
                {index + 1}. {claim.claim}
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                <Chip
                  size="small"
                  icon={config.icon}
                  label={config.label}
                  sx={{
                    background: `${config.color}22`,
                    color: config.color,
                    fontWeight: 600,
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  Confidence: {claim.confidence}%
                </Typography>
              </Stack>
            </Box>
            <IconButton
              onClick={() => setExpanded(!expanded)}
              sx={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}
            >
              <ExpandMoreIcon />
            </IconButton>
          </Stack>

          <Box sx={{ mt: 1.5 }}>
            <LinearProgress
              variant="determinate"
              value={claim.confidence}
              sx={{
                height: 6,
                borderRadius: 4,
                backgroundColor: 'rgba(148,163,184,0.2)',
                '& .MuiLinearProgress-bar': { backgroundColor: config.color, borderRadius: 4 },
              }}
            />
          </Box>

          <Collapse in={expanded}>
            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(148,163,184,0.15)' }}>
              <Typography variant="body2" color="text.secondary" mb={1.5}>
                {claim.explanation}
              </Typography>
              {claim.sources && claim.sources.length > 0 && (
                <>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    SOURCES
                  </Typography>
                  <Stack spacing={0.75} mt={0.5}>
                    {claim.sources.map((src, i) => (
                      <Link
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          fontSize: '0.85rem',
                          color: 'primary.main',
                        }}
                      >
                        <OpenInNewIcon sx={{ fontSize: 14 }} />
                        {src.title || src.url}
                        <Chip
                          label={src.source_type}
                          size="small"
                          sx={{ height: 18, fontSize: '0.65rem', ml: 0.5 }}
                        />
                      </Link>
                    ))}
                  </Stack>
                </>
              )}
              {(!claim.sources || claim.sources.length === 0) && (
                <Typography variant="caption" color="text.secondary">
                  No source links were found for this claim.
                </Typography>
              )}
            </Box>
          </Collapse>
        </CardContent>
      </Card>
    </motion.div>
  )
}
