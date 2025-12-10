'use server'

import { type drive_v3, google } from 'googleapis'

const SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.file'
].join(' ')

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')
  },
  scopes: SCOPES
})

export async function getDriveClient(): Promise<drive_v3.Drive> {
  const drive = google.drive({
    version: 'v3',
    auth
  })

  return drive
}

export async function listFilesInFolder(
  folderId: string
): Promise<drive_v3.Schema$File[]> {
  const drive = await getDriveClient()

  const response = await drive.files.list({
    q: `'${folderId}' in parents and trashed = false`,
    fields: 'files(id, name)'
  })

  return response.data.files || []
}

export async function readAndParseFile(
  fileId: string,
  mimeType: 'json' | 'mdx'
): Promise<object | string | null> {
  const drive = await getDriveClient()

  const response = await drive.files.get(
    {
      fileId,
      alt: 'media'
    },
    { responseType: 'text' }
  )

  if (mimeType === 'json') {
    return JSON.parse(response.data as string)
  }

  return response.data as string
}

// Helper to get a specific folder by name from root
export async function getFolderIdByName(
  folderName: string
): Promise<string | null> {
  const rootFolderId = process.env.DRIVE_FOLDER_ID

  if (!rootFolderId) {
    console.error('DRIVE_FOLDER_ID not configured')
    return null
  }

  try {
    const rootFiles = await listFilesInFolder(rootFolderId)
    const folder = rootFiles.find(file => file.name === folderName)

    if (!folder?.id) {
      console.error(`Folder "${folderName}" not found in Drive`)
      return null
    }

    return folder.id
  } catch (error) {
    console.error(`Error finding folder "${folderName}":`, error)
    return null
  }
}

// Generic function to fetch all MDX files from a folder
export async function getMdxFilesFromFolder(
  folderName: string
): Promise<Array<{ id: string; name: string; content: string }> | null> {
  try {
    const folderId = await getFolderIdByName(folderName)

    if (!folderId) {
      return null
    }

    const files = await listFilesInFolder(folderId)
    const mdxFiles = files.filter(file => file.name?.endsWith('.mdx'))

    if (mdxFiles.length === 0) {
      console.error(`No MDX files found in "${folderName}" folder`)
      return null
    }

    // Parallel file reads with error handling
    const fileContents = await Promise.allSettled(
      mdxFiles.map(async file => {
        if (!file.id || !file.name) {
          throw new Error(`Invalid file data for: ${file.name}`)
        }
        const content = await readAndParseFile(file.id, 'mdx')
        return {
          id: file.id,
          name: file.name,
          content: content as string
        }
      })
    )

    // Filter successful reads
    return fileContents
      .filter(
        (
          result
        ): result is PromiseFulfilledResult<{
          id: string
          name: string
          content: string
        }> => result.status === 'fulfilled'
      )
      .map(result => result.value)
  } catch (error) {
    console.error(`Error fetching MDX files from "${folderName}":`, error)
    return null
  }
}

// Generic function to fetch a single MDX file by slug
export async function getMdxFileBySlug(
  folderName: string,
  slug: string
): Promise<{ content: string; fileName: string } | null> {
  try {
    const folderId = await getFolderIdByName(folderName)

    if (!folderId) {
      return null
    }

    const files = await listFilesInFolder(folderId)
    const mdxFiles = files.filter(file => file.name?.endsWith('.mdx'))

    const targetFile = mdxFiles.find(file => {
      const fileName = file.name?.replace('.mdx', '')
      return fileName?.toLowerCase().replace(/\s+/g, '-') === slug
    })

    if (!targetFile?.id || !targetFile.name) {
      console.error(`File with slug "${slug}" not found in "${folderName}"`)
      return null
    }

    const content = await readAndParseFile(targetFile.id, 'mdx')

    return {
      content: content as string,
      fileName: targetFile.name
    }
  } catch (error) {
    console.error(
      `Error fetching file by slug "${slug}" from "${folderName}":`,
      error
    )
    return null
  }
}
