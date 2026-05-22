/**
 * Gemini API Client (Google Vertex AI)
 * For generating lesson plans, syllabi, and other educational documents
 */

import { VertexAI } from '@google-cloud/vertexai'

let vertexAI: VertexAI | null = null

function initializeVertexAI() {
  if (!vertexAI) {
    const projectId = process.env.NEXT_PUBLIC_GOOGLE_PROJECT_ID
    const location = process.env.NEXT_PUBLIC_GOOGLE_LOCATION || 'us-central1'

    if (!projectId) {
      throw new Error('NEXT_PUBLIC_GOOGLE_PROJECT_ID is not defined')
    }

    vertexAI = new VertexAI({
      project: projectId,
      location: location,
    })
  }
  return vertexAI
}

export interface GenerateDocumentParams {
  curriculum: string
  learningMethod: string
  primarySubject: string
  secondarySubjects?: string[]
  gradeLevel: string
  topic: string
  durationWeeks: number
  documentType: 'Syllabus' | 'Lesson Plan' | 'Unit Planner' | 'RPP'
  schoolContext: {
    name: string
    visionMission: string
    localCharacteristics: string
  }
  languageCode: string
}

export async function generateDocument(params: GenerateDocumentParams) {
  try {
    const vertexai = initializeVertexAI()

    const systemPrompt = `You are an expert educational curriculum designer and lesson planning specialist.
    
School Context:
- Name: ${params.schoolContext.name}
- Vision & Mission: ${params.schoolContext.visionMission}
- Local Context: ${params.schoolContext.localCharacteristics}

Create a comprehensive ${params.documentType} for:
- Curriculum: ${params.curriculum}
- Learning Method: ${params.learningMethod}
- Primary Subject: ${params.primarySubject}
${params.secondarySubjects ? `- Integrated Subjects: ${params.secondarySubjects.join(', ')}` : ''}
- Grade Level: ${params.gradeLevel}
- Duration: ${params.durationWeeks} week(s)
- Topic: ${params.topic}

Return ONLY valid JSON (no markdown, no additional text) with this exact structure:
{
  "learning_objectives": ["objective 1", "objective 2", ...],
  "key_vocabulary": ["term 1", "term 2", ...],
  "activities": [
    {"phase": "Hook", "duration_minutes": 10, "description": "..."},
    {"phase": "Development", "duration_minutes": 30, "description": "..."},
    {"phase": "Closure", "duration_minutes": 10, "description": "..."}
  ],
  "assessment_rubric": {
    "criteria": ["Criteria 1", "Criteria 2"],
    "levels": ["Beginning", "Developing", "Proficient", "Exemplary"],
    "descriptors": {}
  },
  "materials": ["material 1", "material 2"],
  "differentiation": {
    "support": "For struggling learners...",
    "extension": "For advanced learners..."
  },
  "cross_curricular": ["Subject A", "Subject B"]
}

Language: ${params.languageCode}`

    const model = vertexai.getGenerativeModel({
      model: 'gemini-2.0-flash',
    })

    const request = {
      contents: [
        {
          role: 'user' as const,
          parts: [
            {
              text: systemPrompt,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
      safetySettings: [
        {
          category: 'HARM_CATEGORY_HATE_SPEECH',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE',
        },
        {
          category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE',
        },
        {
          category: 'HARM_CATEGORY_SEXUAL_CONTENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE',
        },
        {
          category: 'HARM_CATEGORY_HARASSMENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE',
        },
      ],
    }

    const response = await model.generateContent(request)
    const text = response.response.candidates?.[0]?.content?.parts?.[0]?.text || ''

    // Parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from Gemini')
    }

    const jsonContent = JSON.parse(jsonMatch[0])

    return {
      success: true,
      markdown: text,
      json: jsonContent,
    }
  } catch (error) {
    console.error('Gemini API Error:', error)
    throw error
  }
}

export async function generateAIReport(params: {
  assignments: Array<{
    title: string
    responses: string[]
  }>
  learningObjectives: string[]
  rubricCriteria: string[]
  languageCode: string
}) {
  try {
    const vertexai = initializeVertexAI()

    const systemPrompt = `You are an expert educational assessor. Analyze student submissions and generate a comprehensive AI-generated assessment report.

Learning Objectives: ${params.learningObjectives.join('; ')}
Assessment Criteria: ${params.rubricCriteria.join('; ')}

Student Responses:
${params.assignments.map((a) => `Assignment: ${a.title}\nResponses: ${a.responses.join('\n')}`).join('\n\n')}

Generate a structured assessment report in JSON format with:
{
  "summary": "Overall assessment summary",
  "strengths": ["strength 1", "strength 2"],
  "areas_for_improvement": ["area 1", "area 2"],
  "feedback_per_criterion": {"criterion": "feedback"},
  "recommendations": ["recommendation 1", "recommendation 2"],
  "next_steps": "Suggested next steps for learning"
}

Language: ${params.languageCode}`

    const model = vertexai.getGenerativeModel({
      model: 'gemini-2.0-flash',
    })

    const response = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: systemPrompt,
            },
          ],
        },
      ],
    })

    const text = response.response.candidates?.[0]?.content?.parts?.[0]?.text || ''
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from Gemini')
    }

    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('Gemini Report Generation Error:', error)
    throw error
  }
}
