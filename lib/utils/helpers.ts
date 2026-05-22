/**
 * Utility functions for class merging
 */

export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes
    .filter((item) => typeof item === 'string')
    .join(' ')
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Generate a random token
 */
export function generateToken(length: number = 20): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Compress image before upload
 */
export async function compressImage(
  file: File,
  maxWidth: number = 1200,
  maxHeight: number = 1200,
  quality: number = 0.8
): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height)
        }

        canvas.toBlob(resolve, 'image/jpeg', quality)
      }

      img.src = e.target?.result as string
    }

    reader.readAsDataURL(file)
  })
}

/**
 * Get language label
 */
export function getLanguageLabel(code: string): string {
  const languages: Record<string, string> = {
    id: 'Bahasa Indonesia',
    en: 'English',
    ms: 'Bahasa Melayu',
    ar: 'العربية',
    'zh-CN': '简体中文',
    'zh-TW': '繁體中文',
    fr: 'Français',
    es: 'Español',
    de: 'Deutsch',
    ja: '日本語',
    ko: '한국어',
    th: 'ภาษาไทย',
    tl: 'Filipino',
    hi: 'हिन्दी',
    tr: 'Türkçe',
  }
  return languages[code] || code
}
