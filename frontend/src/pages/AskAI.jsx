import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Grid,
  Alert,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import CodeIcon from '@mui/icons-material/Code'
import ReactMarkdown from 'react-markdown'
import { motion, AnimatePresence } from 'framer-motion'

import ConfidenceGauge from '../components/ConfidenceGauge.jsx'
import ClaimStatusPieChart from '../components/ClaimStatusPieChart.jsx'
import EvidenceCard from '../components/EvidenceCard.jsx'
import { VerificationResultSkeleton } from '../components/LoadingSkeleton.jsx'
import { verifyQuestion, exportHistoryPdf, exportHistoryJson } from '../services/verifyService.js'

export default function AskAI() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await verifyQuestion(question.trim())
      setResult(data)
    } catch (err) {
      setError(err?.response?.data?.detail || 'Verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.ai_answer)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownloadPdf = async () => {
    if (!result) return
    const blob = await exportHistoryPdf(result.id)
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `verification_${result.id}.pdf`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleDownloadJson = async () => {
    if (!result) return
    const blob = await exportHistoryJson(result.id)
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `verification_${result.id}.json`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={0.5}>
        Ask AI
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Ask any factual question. TruthLens will generate an answer and verify every claim against trusted sources.
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                fullWidth
                placeholder="e.g. When was the Eiffel Tower built and how tall is it?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                multiline
                maxRows={4}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<SendIcon />}
                disabled={loading || !question.trim()}
                sx={{
                  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                  minWidth: 160,
                  height: 56,
                }}
              >
                {loading ? 'Verifying...' : 'Verify'}
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading && <VerificationResultSkeleton />}

      <AnimatePresence>
        {result && !loading && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Typography variant="h6" fontWeight={700}>
                    AI Answer
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title={copied ? 'Copied!' : 'Copy answer'}>
                      <IconButton onClick={handleCopy} size="small">
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download PDF Report">
                      <IconButton onClick={handleDownloadPdf} size="small">
                        <PictureAsPdfIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export JSON">
                      <IconButton onClick={handleDownloadJson} size="small">
                        <CodeIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>
                <Box sx={{ '& p': { m: 0, lineHeight: 1.7 } }}>
                  <ReactMarkdown>{result.ai_answer}</ReactMarkdown>
                </Box>
              </CardContent>
            </Card>

            <Grid container spacing={3} mb={1}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} mb={1} textAlign="center">
                      Trust Score
                    </Typography>
                    <ConfidenceGauge value={result.trust_score} label="Trust Score" />
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} mb={1} textAlign="center">
                      Claim Breakdown
                    </Typography>
                    <ClaimStatusPieChart
                      verified={result.verified_count}
                      partiallyVerified={result.partially_verified_count}
                      hallucinated={result.hallucinated_count}
                      unverifiable={result.unverifiable_count}
                    />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Stack direction="row" spacing={1} alignItems="center" mb={2}>
              <Typography variant="h6" fontWeight={700}>
                Claim-by-Claim Verification
              </Typography>
              <Chip label={`${result.claims.length} claims`} size="small" />
            </Stack>

            {result.claims.map((claim, idx) => (
              <EvidenceCard key={idx} claim={claim} index={idx} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}
