import React from 'react'
import { Box } from '@mui/material'
import PublicNavbar from '../components/PublicNavbar.jsx'
import PublicFooter from '../components/PublicFooter.jsx'
import HeroSection from '../components/landing/HeroSection.jsx'
import FeaturesSection from '../components/landing/FeaturesSection.jsx'
import PricingSection from '../components/landing/PricingSection.jsx'
import FAQSection from '../components/landing/FAQSection.jsx'
import ContactSection from '../components/landing/ContactSection.jsx'

export default function LandingPage() {
  return (
    <Box>
      <PublicNavbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <PublicFooter />
    </Box>
  )
}
