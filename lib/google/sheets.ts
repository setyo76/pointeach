/**
 * Google Sheets API Integration
 * For exporting assessment rubrics to Google Sheets
 */

import { google } from 'googleapis'

function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON || '{}'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  return google.sheets({ version: 'v4', auth })
}

export async function createRubricSheet(params: {
  title: string
  criteria: string[]
  levels: string[]
  descriptors: Record<string, Record<string, string>>
}): Promise<string> {
  try {
    const sheets = getSheetsClient()

    // Create spreadsheet
    const spreadsheet = await sheets.spreadsheets.create({
      requestBody: {
        properties: {
          title: params.title,
        },
        sheets: [
          {
            properties: {
              sheetId: 0,
              title: 'Rubric',
            },
          },
        ],
      },
      fields: 'spreadsheetId',
    })

    const spreadsheetId = spreadsheet.data.spreadsheetId || ''

    // Prepare data for rubric
    const values = [
      ['Criteria', ...params.levels],
      ...params.criteria.map((criterion) => [
        criterion,
        ...params.levels.map(
          (level) => params.descriptors[criterion]?.[level] || ''
        ),
      ]),
    ]

    // Update sheet with rubric data
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: 'Rubric!A1',
      valueInputOption: 'RAW',
      requestBody: { values },
    })

    return spreadsheetId
  } catch (error) {
    console.error('Create Rubric Sheet Error:', error)
    throw error
  }
}
