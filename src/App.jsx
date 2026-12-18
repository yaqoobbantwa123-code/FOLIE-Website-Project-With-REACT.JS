import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import RootLayout from '@/components/layout/RootLayout'
import ProtectedRoute from '@/components/account/ProtectedRoute'
import AccountLayout from '@/components/account/AccountLayout'
import InitialLoader from '@/components/common/InitialLoader'
import { initThemeListener } from '@/store/themeStore'

const Home = lazy(() => import('@/pages/Home/Home'))
const Shop = lazy(() => import('@/pages/Shop/Shop'))
const Search = lazy(() => import('@/pages/Shop/Search'))
const Wishlist = lazy(() => import('@/pages/Shop/Wishlist'))
const Compare = lazy(() => import('@/pages/Shop/Compare'))
const Categories = lazy(() => import('@/pages/Categories/Categories'))
const Category = lazy(() => import('@/pages/Categories/Category'))
const Authors = lazy(() => import('@/pages/Authors/Authors'))
const AuthorDetail = lazy(() => import('@/pages/Authors/AuthorDetail'))
const BookDetails = lazy(() => import('@/pages/Books/BookDetails'))
const CollectionPage = lazy(() => import('@/pages/Collections/CollectionPage'))
const Cart = lazy(() => import('@/pages/Cart/Cart'))
const Checkout = lazy(() => import('@/pages/Checkout/Checkout'))
const OrderSuccess = lazy(() => import('@/pages/Order/OrderSuccess'))
const OrderTracking = lazy(() => import('@/pages/OrderTracking/OrderTracking'))
const About = lazy(() => import('@/pages/About/About'))
const Contact = lazy(() => import('@/pages/Contact/Contact'))
const FAQ = lazy(() => import('@/pages/FAQ/FAQ'))
const Journal = lazy(() => import('@/pages/Journal/Journal'))
const JournalArticle = lazy(() => import('@/pages/Journal/JournalArticle'))
const Offers = lazy(() => import('@/pages/Offers/Offers'))
const PolicyPage = lazy(() => import('@/pages/StaticPages/PolicyPage'))
const NotFound = lazy(() => import('@/pages/StaticPages/NotFound'))

const Login = lazy(() => import('@/pages/Auth/Login'))
const Signup = lazy(() => import('@/pages/Auth/Signup'))
const ForgotPassword = lazy(() => import('@/pages/Auth/ForgotPassword'))
const ResetPassword = lazy(() => import('@/pages/Auth/ResetPassword'))
const VerifyEmail = lazy(() => import('@/pages/Auth/VerifyEmail'))

const AccountOverview = lazy(() => import('@/pages/Account/AccountOverview'))
const AccountProfile = lazy(() => import('@/pages/Account/AccountProfile'))
const AccountOrders = lazy(() => import('@/pages/Account/AccountOrders'))
const AccountOrderDetail = lazy(() => import('@/pages/Account/AccountOrderDetail'))
const AccountWishlist = lazy(() => import('@/pages/Account/AccountWishlist'))
const AccountAddresses = lazy(() => import('@/pages/Account/AccountAddresses'))
const AccountPaymentMethods = lazy(() => import('@/pages/Account/AccountPaymentMethods'))
const AccountReviews = lazy(() => import('@/pages/Account/AccountReviews'))
const AccountNotifications = lazy(() => import('@/pages/Account/AccountNotifications'))
const AccountSettings = lazy(() => import('@/pages/Account/AccountSettings'))
const AccountSecurity = lazy(() => import('@/pages/Account/AccountSecurity'))

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-paper" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="font-serif text-2xl tracking-[0.24em] text-ink">FOLIÉ</span>
        <span className="h-px w-12 overflow-hidden bg-line">
          <span className="block h-full w-1/2 animate-[shimmer_1.4s_linear_infinite] bg-accent" />
        </span>
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  )
}

export default function App() {
  useEffect(() => initThemeListener(), [])

  return (
    <>
      <InitialLoader />
      <Suspense fallback={<PageLoader />}>
        <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />

          <Route path="shop" element={<Shop />} />
          <Route path="search" element={<Search />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="compare" element={<Compare />} />
          <Route path="categories" element={<Categories />} />
          <Route path="category/:slug" element={<Category />} />
          <Route path="authors" element={<Authors />} />
          <Route path="authors/:slug" element={<AuthorDetail />} />
          <Route path="book/:slug" element={<BookDetails />} />

          <Route path="bestsellers" element={<CollectionPage type="bestsellers" />} />
          <Route path="new-arrivals" element={<CollectionPage type="new-arrivals" />} />
          <Route path="trending" element={<CollectionPage type="trending" />} />
          <Route path="editors-picks" element={<CollectionPage type="editors-picks" />} />

          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-success/:orderId" element={<OrderSuccess />} />
          <Route path="order-tracking" element={<OrderTracking />} />

          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="journal" element={<Journal />} />
          <Route path="journal/:slug" element={<JournalArticle />} />
          <Route path="offers" element={<Offers />} />

          <Route path="privacy-policy" element={<PolicyPage policyKey="privacy" />} />
          <Route path="terms" element={<PolicyPage policyKey="terms" />} />
          <Route path="shipping-policy" element={<PolicyPage policyKey="shipping" />} />
          <Route path="returns-policy" element={<PolicyPage policyKey="returns" />} />

          <Route path="auth">
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="verify-email" element={<VerifyEmail />} />
          </Route>

          <Route
            path="account"
            element={
              <ProtectedRoute>
                <AccountLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AccountOverview />} />
            <Route path="profile" element={<AccountProfile />} />
            <Route path="orders" element={<AccountOrders />} />
            <Route path="orders/:orderId" element={<AccountOrderDetail />} />
            <Route path="wishlist" element={<AccountWishlist />} />
            <Route path="addresses" element={<AccountAddresses />} />
            <Route path="payment-methods" element={<AccountPaymentMethods />} />
            <Route path="reviews" element={<AccountReviews />} />
            <Route path="notifications" element={<AccountNotifications />} />
            <Route path="settings" element={<AccountSettings />} />
            <Route path="security" element={<AccountSecurity />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </Suspense>
    </>
  )
}
