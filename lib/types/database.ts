/**
 * Database Types (auto-generated from Supabase)
 * Generated types based on the schema
 */

export interface OutputLanguage {
  id: string
  code: string
  label: string
  is_active: boolean
}

export interface Curriculum {
  id: string
  code: string
  full_name: string
  region: string | null
  is_active: boolean
}

export interface LearningMethod {
  id: string
  code: string
  label: string
  description: string | null
  is_active: boolean
}

export interface Subject {
  id: string
  name: string
  category: string | null
  is_active: boolean
}

export interface School {
  id: string
  school_name: string
  vision_mission: string | null
  local_characteristics: string | null
  logo_url: string | null
  country: string
  city: string | null
  timezone: string
  website: string | null
  default_language_code: string
  created_at: string
}

export interface Profile {
  id: string
  school_id: string | null
  full_name: string
  email: string
  nip: string | null
  role: 'school_admin' | 'teacher' | 'student'
  grade_level: string | null
  avatar_url: string | null
  preferred_language_code: string | null
  google_tokens: Record<string, any> | null
  created_at: string
  updated_at: string
}

export interface AdminDocument {
  id: string
  teacher_id: string
  curriculum_id: string
  learning_method_id: string
  primary_subject_id: string
  document_type: 'Syllabus' | 'Lesson Plan' | 'Unit Planner' | 'RPP'
  grade_level: string
  topic_title: string
  duration_weeks: number
  output_language_code: string | null
  ai_markdown_content: string
  ai_json_content: Record<string, any> | null
  gdocs_file_id: string | null
  gsheets_file_id: string | null
  gdrive_folder_id: string | null
  created_at: string
  updated_at: string
}

export interface MasterAssignment {
  id: string
  document_id: string
  assignment_title: string
  task_instructions: string
  requires_photo_upload: boolean
  requires_video_link: boolean
  requires_data_table: boolean
  assignment_token: string
  is_active: boolean
  activated_at: string | null
  created_at: string
}

export interface StudentGroup {
  id: string
  master_assignment_id: string
  group_name: string
  group_token: string
  member_names: string[]
  status: 'draft' | 'submitted' | 'graded'
  grade_score: number | null
  teacher_feedback: string | null
  created_at: string
  updated_at: string
}

export interface StudentSubmission {
  id: string
  group_id: string
  response_type: 'text' | 'image' | 'video_link' | 'data_table'
  submission_content: string
  storage_path: string | null
  sort_order: number
  created_at: string
}
