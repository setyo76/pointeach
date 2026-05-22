/**
 * Google Docs API Integration
 * For exporting lesson plans and reports to Google Docs
 */

import { google } from 'googleapis'

export interface GoogleDocsExportParams {
  title: string
  content: string
  rubricData?: Record<string, string>
  imageUrls?: string[]
}

// Initialize Docs API
function getDocsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON || '{}'),
    scopes: [
      'https://www.googleapis.com/auth/documents',
      'https://www.googleapis.com/auth/drive',
    ],
  })

  return {
    docs: google.docs({ version: 'v1', auth }),
    drive: google.drive({ version: 'v3', auth }),
  }
}

export async function createGoogleDoc(params: {
  title: string
  folderId?: string
}): Promise<string> {
  try {
    const { drive } = getDocsClient()

    const file = await drive.files.create({
      requestBody: {
        name: params.title,
        mimeType: 'application/vnd.google-apps.document',
        parents: params.folderId ? [params.folderId] : undefined,
      },
      fields: 'id',
    })

    return file.data.id || ''
  } catch (error) {
    console.error('Create Google Doc Error:', error)
    throw error
  }
}

export async function updateGoogleDoc(
  docId: string,
  content: string,
  imageUrls?: string[]
): Promise<void> {
  try {
    const { docs } = getDocsClient()

    const requests: any[] = [
      {
        insertText: {
          text: content,
          location: { index: 1 },
        },
      },
    ]

    if (imageUrls && imageUrls.length > 0) {
      imageUrls.forEach((url, index) => {
        requests.push({
          insertImage: {
            image: {
              sourceUri: url,
            },
            location: { index: 1 + index * 100 },
          },
        })
      })
    }

    await docs.documents.batchUpdate({
      documentId: docId,
      requestBody: { requests },
    })
  } catch (error) {
    console.error('Update Google Doc Error:', error)
    throw error
  }
}

export async function createGoogleFolder(folderName: string): Promise<string> {
  try {
    const { drive } = getDocsClient()

    const file = await drive.files.create({
      requestBody: {
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder',
      },
      fields: 'id',
    })

    return file.data.id || ''
  } catch (error) {
    console.error('Create Google Folder Error:', error)
    throw error
  }
}
