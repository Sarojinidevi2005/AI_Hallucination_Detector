import React, { useEffect, useState, useCallback } from 'react'
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  Stack,
  Chip,
  IconButton,
  Tooltip,
  Collapse,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import DeleteIcon from '@mui/icons-material/Delete'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import CodeIcon from '@mui/icons-material/Code'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { motion } from 'framer-motion'

import { HistoryListSkeleton } from '../components/LoadingSkeleton.jsx'
import {
  getHistory,
  deleteHistoryItem,
  exportHistoryPdf,
  exportHistoryJson,
} from '../services/verifyService.js'

const STATUS_COLOR = (score) => {
  if (score >= 75) return '#22c55e'
  if (score >= 50) return '#f59e0b'
  return '#ef4444'
}

export default function History() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [error, setError] = useState('')

  const fetchHistory = useCallback(async (searchTerm = '') => {
    setLoading(true)
    setError('')
    try {
      const data = await getHistory(searchTerm)
      setItems(data.items)
    } catch (err) {
      setError('Failed to load history.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchHistory()
  }, [fetchHistory])

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchHistory(search)
    }, 400)
    return () => clearTimeout(timeout)
  }, [search, fetchHistory])

  const handleDeleteConfirmed = async () => {
    if (!deleteTarget) return
    try {
      await deleteHistoryItem(deleteTarget)
      setItems((prev) => prev.filter((item) => item.id !== deleteTarget))
    } catch (err) {
      setError('Failed to delete history item.')
    } finally {
      setDeleteTarget(null)
    }
  }

  const handleDownloadPdf = async (id) => {
    const blob = await exportHistoryPdf(id)
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `verification_${id}.pdf`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleDownloadJson = async (id) => {
    const blob = await exportHistoryJson(id)
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `verification_${id}.json`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={0.5}>
        History
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Browse, search, and manage all your past verifications.
      </Typography>

      <TextField
        fullWidth
        placeholder="Search your questions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Card>
          <CardContent>
            <HistoryListSkeleton />
          </CardContent>
        </Card>
      ) : items.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="body1" color="text.secondary">
              No verification history yet. Head to "Ask AI" to get started.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Stack spacing={2}>
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
            >
              <Card>
                <CardContent>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ sm: 'center' }}
                    spacing={1}
                  >
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography variant="body1" fontWeight={600} noWrap>
                        {item.question}
                      </Typography>
                      <Stack direction="row" spacing={1} mt={0.5} alignItems="center" flexWrap="wrap" useFlexGap>
                        <Chip
                          size="small"
                          label={`Trust ${item.trust_score}%`}
                          sx={{
                            background: `${STATUS_COLOR(item.trust_score)}22`,
                            color: STATUS_COLOR(item.trust_score),
                            fontWeight: 600,
                          }}
                        />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(item.created_at).toLocaleString()}
                        </Typography>
                      </Stack>
                    </Box>

                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Download PDF">
                        <IconButton size="small" onClick={() => handleDownloadPdf(item.id)}>
                          <PictureAsPdfIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Export JSON">
                        <IconButton size="small" onClick={() => handleDownloadJson(item.id)}>
                          <CodeIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" onClick={() => setDeleteTarget(item.id)}>
                          <DeleteIcon fontSize="small" color="error" />
                        </IconButton>
                      </Tooltip>
                      <IconButton
                        size="small"
                        onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                        sx={{
                          transform: expandedId === item.id ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.3s',
                        }}
                      >
                        <ExpandMoreIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>

                  <Collapse in={expandedId === item.id}>
                    <Divider sx={{ my: 1.5 }} />
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      {item.ai_answer}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Chip size="small" label={`Verified: ${item.verified_count}`} color="success" variant="outlined" />
                      <Chip size="small" label={`Partial: ${item.partially_verified_count}`} color="warning" variant="outlined" />
                      <Chip size="small" label={`Hallucinated: ${item.hallucinated_count}`} color="error" variant="outlined" />
                      <Chip size="small" label={`Unverifiable: ${item.unverifiable_count}`} variant="outlined" />
                    </Stack>
                  </Collapse>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Stack>
      )}

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Delete this history item?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            This action cannot be undone. The verification result will be permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDeleteConfirmed}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
