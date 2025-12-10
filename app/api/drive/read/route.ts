import { NextResponse } from 'next/server'
import { readAndParseFile } from '@/lib/drive'

type SupportedFileType = 'json' | 'text' | 'mdx'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const fileId = searchParams.get('fileId')
  const type = searchParams.get('type') as SupportedFileType

  if (!fileId || !type) {
    return NextResponse.json(
      { error: 'Missing fileId or type parameter' },
      { status: 400 }
    )
  }

  const validTypes: SupportedFileType[] = ['json', 'text', 'mdx']
  if (!validTypes.includes(type)) {
    return NextResponse.json(
      {
        error: `Unsupported file type specified. Must be one of: ${validTypes.join(', ')}`
      },
      { status: 400 }
    )
  }

  try {
    const fileContent = await readAndParseFile(fileId, type)
    return NextResponse.json({ fileContent })
  } catch (error) {
    console.error('Error in GET /api/drive/read:', error)

    let statusCode = 500
    if (error instanceof Error && error.message.includes('Invalid JSON')) {
      statusCode = 422
    }

    return NextResponse.json(
      { error: 'Failed to read file' },
      { status: statusCode }
    )
  }
}
