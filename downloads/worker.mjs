const downloads = new Map([
  ['/downloads/offline-convert.exe', {
    key: 'offline-convert/v1.0.1/Offline-Convert.exe',
    filename: 'Offline Convert.exe',
    type: 'application/octet-stream',
  }],
  ['/downloads/resume.pdf', {
    key: 'resume/baae47bae3a4/Puru-Singh-Resume.pdf',
    filename: 'Puru_Singh_Resume.pdf',
    type: 'application/pdf',
  }],
])

function downloadHeaders(object, download) {
  return new Headers({
    'Content-Type': download.type,
    'Content-Disposition': `attachment; filename="${download.filename}"`,
    'Content-Length': String(object.size),
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
    'ETag': object.httpEtag,
    'Last-Modified': object.uploaded.toUTCString(),
  })
}

function readRange(value, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value)
  if (!match || (!match[1] && !match[2])) return null

  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1
  if (start >= size || end < start) return null
  return { offset: start, length: end - start + 1 }
}

export default {
  async fetch(request, env) {
    const download = downloads.get(new URL(request.url).pathname)
    if (!download) {
      return new Response('Not found', { status: 404 })
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
    }

    const bucket = env.DOWNLOADS
    const { key } = download
    const rangeHeader = request.headers.get('Range')
    let range

    if (request.method === 'HEAD' || rangeHeader) {
      const metadata = await bucket.head(key)
      if (!metadata) return new Response('Download unavailable', { status: 404 })
      if (request.method === 'HEAD') return new Response(null, { headers: downloadHeaders(metadata, download) })

      const ifRange = request.headers.get('If-Range')
      if (!ifRange || ifRange === metadata.httpEtag || ifRange === metadata.uploaded.toUTCString()) {
        range = readRange(rangeHeader, metadata.size)
        if (!range) {
          return new Response(null, {
            status: 416,
            headers: { 'Content-Range': `bytes */${metadata.size}` },
          })
        }
      }
    }

    const object = await bucket.get(key, range ? { range } : undefined)
    if (!object) return new Response('Download unavailable', { status: 404 })
    const headers = downloadHeaders(object, download)

    if (range) {
      const { offset, length } = range
      headers.set('Content-Length', String(length))
      headers.set('Content-Range', `bytes ${offset}-${offset + length - 1}/${object.size}`)
    }
    return new Response(object.body, { status: range ? 206 : 200, headers })
  },
}
