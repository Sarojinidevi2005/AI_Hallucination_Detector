import React from 'react'
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

const faqs = [
  {
    q: 'How does TruthLens detect hallucinations?',
    a: 'When you ask a question, Gemini 2.5 Flash generates an answer, then extracts every discrete factual claim from it. Each claim is independently checked against Wikipedia, Wikidata, Crossref, live news, and web search results, and Gemini judges whether the evidence supports, partially supports, or contradicts the claim.',
  },
  {
    q: 'What do "verified", "partially verified", and "hallucinated" mean?',
    a: '"Verified" means the claim is strongly supported by trusted sources. "Partially verified" means there is some supporting evidence but with missing detail or nuance. "Hallucinated" means the evidence contradicts the claim or no evidence supports it at all.',
  },
  {
    q: 'Can I export my verification results?',
    a: 'Yes. Every verification can be exported as a polished PDF report or a raw JSON file directly from your History page, so you can share, archive, or further analyze the results.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes, the Free plan includes 20 verifications per month with core fact-checking features so you can try TruthLens before upgrading.',
  },
  {
    q: 'How accurate is the trust score?',
    a: 'The trust score is a weighted aggregate of all claim verdicts in an answer. While no automated system is perfect, TruthLens is transparent about its sources and reasoning so you can always verify the evidence yourself.',
  },
]

export default function FAQSection() {
  return (
    <Box id="faq" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Box textAlign="center" mb={6}>
          <Typography variant="overline" color="primary" fontWeight={700}>
            FAQ
          </Typography>
          <Typography variant="h3" sx={{ mt: 1 }}>
            Frequently asked <span className="gradient-text">questions</span>
          </Typography>
        </Box>

        {faqs.map((faq, idx) => (
          <Accordion key={idx} sx={{ mb: 1.5, borderRadius: 3, '&:before': { display: 'none' } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>{faq.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" color="text.secondary">
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  )
}
