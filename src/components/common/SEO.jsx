import { Helmet } from 'react-helmet-async'

const SITE = 'FOLIÉ'
const BASE_TITLE = 'FOLIÉ — The Art of Reading'
const DEFAULT_DESCRIPTION =
  'FOLIÉ is a curated online bookstore for literature, ideas and beautifully made editions. Discover bestsellers, new arrivals and editor’s picks.'

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image = '/favicon.svg',
  type = 'website',
  noIndex = false,
}) {
  const fullTitle = title ? `${title} — ${SITE}` : BASE_TITLE
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:site_name" content={SITE} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
