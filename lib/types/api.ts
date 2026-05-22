/**
 * API response types
 */

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface DocumentGenerationRequest {
  curriculum_id: string
  learning_method_id: string
  primary_subject_id: string
  secondary_subject_ids?: string[]
  grade_level: string
  topic_title: string
  duration_weeks: number
  document_type: 'Syllabus' | 'Lesson Plan' | 'Unit Planner' | 'RPP'
  output_language_code?: string
}

export interface DocumentGenerationResponse {
  document_id: string
  ai_markdown_content: string
  ai_json_content: Record<string, any>
}

export interface AssignmentResponse {
  assignment_id: string
  assignment_token: string
  public_url: string
}

export interface SubmissionResponse {
  submission_id: string
  storage_url?: string
}
