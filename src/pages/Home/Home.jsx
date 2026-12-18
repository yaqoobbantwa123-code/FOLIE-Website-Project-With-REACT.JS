import SEO from '@/components/common/SEO'
import Hero from '@/components/home/Hero'
import FeaturedSection from '@/components/home/FeaturedSection'
import CategoriesSection from '@/components/home/CategoriesSection'
import BestsellersSection from '@/components/home/BestsellersSection'
import NewArrivalsSection from '@/components/home/NewArrivalsSection'
import TrendingSection from '@/components/home/TrendingSection'
import EditorsPicksSection from '@/components/home/EditorsPicksSection'
import AuthorSpotlight from '@/components/home/AuthorSpotlight'
import OffersSection from '@/components/home/OffersSection'
import JournalSection from '@/components/home/JournalSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import NewsletterSection from '@/components/home/NewsletterSection'

export default function Home() {
  return (
    <>
      <SEO
        description="FOLIÉ is a curated online bookstore for literature, ideas and beautifully made editions. Discover bestsellers, new arrivals and editor’s picks from around the world."
      />
      <Hero />
      <FeaturedSection />
      <CategoriesSection />
      <BestsellersSection />
      <NewArrivalsSection />
      <TrendingSection />
      <EditorsPicksSection />
      <AuthorSpotlight />
      <OffersSection />
      <JournalSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  )
}
