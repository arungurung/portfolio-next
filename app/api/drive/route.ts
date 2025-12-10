import { NextResponse } from 'next/server'
import { listFilesInFolder } from '@/lib/drive'

export async function GET() {
  const folderId = process.env.DRIVE_FOLDER_ID

  if (!folderId) {
    return new Response('DRIVE_FOLDER_ID not configured', { status: 500 })
  }

  try {
    const files = await listFilesInFolder(folderId)

    return NextResponse.json({ files })
  } catch (error) {
    console.error('Error in GET /api/drive:', error)
    return NextResponse.json(
      { error: 'Failed to fetch files' },
      { status: 500 }
    )
  }
}
