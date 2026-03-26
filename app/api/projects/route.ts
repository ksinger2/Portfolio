import { readFile, writeFile } from 'fs/promises'
import { join } from 'path'

export const dynamic = 'force-dynamic'

const DATA_PATH = join(process.cwd(), 'app/data/projects.json')

export async function GET() {
  const data = await readFile(DATA_PATH, 'utf-8')
  return Response.json(JSON.parse(data))
}

export async function PUT(request: Request) {
  const projects = await request.json()
  await writeFile(DATA_PATH, JSON.stringify(projects, null, 2), 'utf-8')
  return Response.json({ ok: true })
}
