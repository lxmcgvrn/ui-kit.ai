import { getPages } from '#lib/pages'

export const dynamic = 'force-static'

/** Every page's title, description and URL, fetched when search first opens. */
export function GET() {
  return Response.json(getPages())
}
