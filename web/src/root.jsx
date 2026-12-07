import { useEffect } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useNavigate } from 'react-router'
import { legacyHashTarget } from './seo/site'
import './styles/global.scss'

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#f7f7f0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/pfp.jpg" />
        <link rel="preload" as="font" href="/fonts/dm-sans.ttf" type="font/ttf" crossOrigin="anonymous" />
        <noscript><style>{`
          [data-needs-js] { display: none !important; }
          @media (max-width: 640px) {
            header:has(#main-nav) > div { flex-wrap: wrap; padding-top: 10px; }
            #main-nav { display: flex; flex-wrap: wrap; position: static; padding: 8px 0; box-shadow: none; border: 0; gap: 4px; }
            #main-nav a { padding: 5px 8px; }
          }
        `}</style></noscript>
        <Meta />
        <Links />
        <script defer src="https://metrics.puru.live/script.js" data-website-id="d511bbab-b7f0-415c-9ce4-217dab667447"></script>
      </head>
      <body>
        {/* #root keeps global.scss's `html, body, #root { height: 100% }` rule working */}
        <div id="root">{children}</div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  const navigate = useNavigate()

  // The site used HashRouter until 2026-10; forward old links like puru.live/#/about
  useEffect(() => {
    const target = legacyHashTarget(window.location.hash)
    if (target) navigate(target, { replace: true })
  }, [navigate])

  return <Outlet />
}
