// Read-only API, matching the routes in trustscore/server.js.
import TS from '../../trustscore/public/score.js'

export default async (req: Request) => {
  if (req.method !== 'GET') {
    return Response.json({ error: 'Public demo is read-only' }, { status: 405, headers: { Allow: 'GET' } })
  }
  const { pathname } = new URL(req.url)
  return Response.json(pathname.startsWith('/api/matches') ? TS.rank(TS.candidates, TS.brief) : TS.candidates)
}

export const config = { path: ['/api/candidates', '/api/matches'] }
