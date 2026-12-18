import { Outlet } from 'react-router-dom'
import Header from '@/components/navigation/Header'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/layout/SmoothScroll'
import ScrollRevealManager from '@/components/layout/ScrollRevealManager'
import ScrollTopButton from '@/components/layout/ScrollTopButton'
import QuickViewModal from '@/components/books/QuickViewModal'

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-paper"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollRevealManager />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QuickViewModal />
      <ScrollTopButton />
    </div>
  )
}
