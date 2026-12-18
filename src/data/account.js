export const demoAddresses = [
  {
    id: 'addr1',
    label: 'Home',
    firstName: 'Clara',
    lastName: 'Whitmore',
    line1: '18 Fitzwilliam Square',
    line2: 'Apt 3',
    city: 'Dublin',
    postalCode: 'D02 XY45',
    country: 'Ireland',
    phone: '+353 1 555 0142',
    isDefault: true,
  },
  {
    id: 'addr2',
    label: 'Studio',
    firstName: 'Clara',
    lastName: 'Whitmore',
    line1: '4 Drury Street',
    line2: 'Second floor',
    city: 'Dublin',
    postalCode: 'D02 A321',
    country: 'Ireland',
    phone: '+353 1 555 0199',
    isDefault: false,
  },
]

export const demoOrders = [
  {
    id: 'FOL-7A2K9',
    date: '2026-06-02',
    status: 'Delivered',
    payment: 'Visa ending 4242',
    deliveryMethod: 'Standard delivery',
    trackingNumber: 'FL123456789IE',
    items: [
      { bookId: 'b01', qty: 1, price: 24.9 },
      { bookId: 'b08', qty: 1, price: 17.9 },
    ],
    address: demoAddresses[0],
    subtotal: 42.8,
    shipping: 5.9,
    discount: 4.28,
    total: 44.42,
    timeline: [
      { label: 'Order placed', date: '2026-06-02T09:14:00', done: true },
      { label: 'Payment confirmed', date: '2026-06-02T09:15:00', done: true },
      { label: 'Dispatched from Dublin', date: '2026-06-03T11:40:00', done: true },
      { label: 'In transit', date: '2026-06-04T08:20:00', done: true },
      { label: 'Delivered', date: '2026-06-05T14:02:00', done: true },
    ],
  },
  {
    id: 'FOL-5Q8M2',
    date: '2026-07-11',
    status: 'In transit',
    payment: 'Visa ending 4242',
    deliveryMethod: 'Express delivery',
    trackingNumber: 'FL987654321IE',
    items: [
      { bookId: 'b05', qty: 1, price: 22.0 },
      { bookId: 'b12', qty: 1, price: 32.0 },
      { bookId: 'b31', qty: 1, price: 18.5 },
    ],
    address: demoAddresses[0],
    subtotal: 72.5,
    shipping: 12.9,
    discount: 10.88,
    total: 74.52,
    timeline: [
      { label: 'Order placed', date: '2026-07-11T17:30:00', done: true },
      { label: 'Payment confirmed', date: '2026-07-11T17:31:00', done: true },
      { label: 'Dispatched from Dublin', date: '2026-07-12T09:05:00', done: true },
      { label: 'In transit', date: '2026-07-12T18:45:00', done: true },
      { label: 'Delivered', date: '', done: false },
    ],
  },
]

export const demoReviews = [
  {
    id: 'ur1',
    bookSlug: 'wildflower-hours',
    title: 'A book that changed my mornings',
    rating: 5,
    body: 'I started reading one essay each morning before checking my phone. Six weeks later the habit is still with me.',
    date: '2026-06-20',
    status: 'Published',
  },
  {
    id: 'ur2',
    bookSlug: 'the-longest-winter-in-lisbon',
    title: 'Quiet, precise, unforgettable',
    rating: 5,
    body: 'The best novel I have read this year. Ferreira’s prose is extraordinary.',
    date: '2026-05-11',
    status: 'Published',
  },
]

export const accountNav = [
  { label: 'Overview', to: '/account', icon: 'overview' },
  { label: 'My profile', to: '/account/profile', icon: 'profile' },
  { label: 'My orders', to: '/account/orders', icon: 'orders' },
  { label: 'Wishlist', to: '/account/wishlist', icon: 'wishlist' },
  { label: 'Saved addresses', to: '/account/addresses', icon: 'addresses' },
  { label: 'Payment methods', to: '/account/payment-methods', icon: 'payment' },
  { label: 'My reviews', to: '/account/reviews', icon: 'reviews' },
  { label: 'Notifications', to: '/account/notifications', icon: 'notifications' },
  { label: 'Account settings', to: '/account/settings', icon: 'settings' },
  { label: 'Password & security', to: '/account/security', icon: 'security' },
]

export default demoOrders
