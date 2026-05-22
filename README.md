# Pointeach - AI-Powered Lesson Planning Platform

Aplikasi web untuk membuat rencana pembelajaran yang disesuaikan dengan kurikulum lokal menggunakan AI (Gemini), terintegrasi dengan Google Docs/Sheets, dan Supabase sebagai backend.

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Stack Teknologi](#stack-teknologi)
- [Setup Awal](#setup-awal)
- [Struktur Proyek](#struktur-proyek)
- [Tahap Pengembangan](#tahap-pengembangan)
- [Environment Variables](#environment-variables)

## ✨ Fitur Utama

- ✅ **Multi-Kurikulum**: Mendukung Kurikulum Merdeka, K13, Cambridge, IB, dan lainnya
- 🤖 **Generasi AI**: Buat rencana pembelajaran, silabus, dan LKPD dengan Gemini API
- 📄 **Google Integration**: Ekspor langsung ke Google Docs dan Sheets
- 🌍 **Multi-Bahasa**: Dukungan 15+ bahasa termasuk Bahasa Indonesia
- 👥 **Manajemen Siswa**: Sistem pengumpulan tugas untuk kelompok siswa
- 📊 **Penilaian Rubrik**: Buat dan ekspor rubrik penilaian terstruktur
- 🔐 **Keamanan**: Row-Level Security (RLS) di semua tabel
- 💾 **Storage**: Upload foto dan dokumen ke Supabase Storage

## 🛠 Stack Teknologi

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL), Middleware Auth
- **AI**: Google Gemini 2.0 Flash (Vertex AI)
- **APIs**: Google Docs API, Google Sheets API, OAuth 2.0
- **Deployment**: Vercel
- **Database**: PostgreSQL dengan 11 tabel dan RLS policies

## 🚀 Setup Awal

### Prasyarat

- Node.js 18+
- npm atau yarn
- Akun Supabase dengan database yang sudah di-seed
- Google Cloud Console project dengan OAuth 2.0 credentials
- Akun Google untuk testing

### Instalasi

1. **Clone proyek** (atau ekstrak dari folder yang ada)
   ```bash
   cd "d:\Ag. Setyo N Port\pointeach"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Isi semua variabel di `.env.local` dengan credentials dari:
   - Supabase Project Settings
   - Google Cloud Console (OAuth & Gemini)

4. **Run development server**
   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Proyek

```
pointeach/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes (login, signup)
│   ├── (dashboard)/              # Protected dashboard routes
│   ├── api/                       # API routes
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client
│   │   ├── server.ts             # Server Supabase client
│   │   └── middleware.ts         # Auth middleware
│   ├── gemini/
│   │   └── client.ts             # Gemini API client
│   ├── google/
│   │   ├── docs.ts               # Google Docs API
│   │   └── sheets.ts             # Google Sheets API
│   └── utils/
│       └── helpers.ts            # Utility functions
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Layout components
│   └── forms/                    # Form components
├── public/                       # Static files
├── middleware.ts                 # Next.js middleware
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 📊 Tahap Pengembangan (Roadmap)

### ✅ Tahap 1: Database Setup
- [x] Schema dengan 11 tabel
- [x] Seed data untuk lookup tables
- [x] RLS policies
- [x] Storage buckets

### 🔄 Tahap 2: Next.js Setup (SEKARANG)
- [x] Proyek Next.js 14 + TypeScript + Tailwind
- [x] Dependencies installed
- [x] Supabase client integration
- [x] Folder structure ready
- [ ] **NEXT**: Install dependencies dengan `npm install`
- [ ] **NEXT**: Setup Google OAuth credentials

### 📌 Tahap 3: Google OAuth & Login
- [ ] Google OAuth credentials setup
- [ ] Login page dengan "Sign in with Google"
- [ ] Auto-create profil di tabel profiles
- [ ] Session management

### 👤 Tahap 4: Profil & Setup Sekolah
- [ ] Halaman profil guru
- [ ] Form setup sekolah (visi/misi, kurikulum, bahasa default)
- [ ] Upload logo sekolah
- [ ] Preferensi bahasa

### 🤖 Tahap 5: Gemini Integration
- [ ] Form generate dokumen
- [ ] System prompt engineering
- [ ] Generate lesson plan / syllabus / RPP
- [ ] Simpan ke admin_documents table

### 📄 Tahap 6: Google Docs & Sheets API
- [ ] Ekspor ke Google Docs dengan formatting
- [ ] Ekspor rubrik ke Google Sheets
- [ ] Auto-create folder di Google Drive

### 👨‍🎓 Tahap 7: LKPD & Student Submissions
- [ ] Public student URL: `/s/{token}/{group_token}`
- [ ] Form siswa tanpa login
- [ ] Upload foto & data tabel
- [ ] Auto-compression di frontend
- [ ] localStorage fallback

### 🎓 Tahap 8: AI Reports & Deployment
- [ ] Generate AI-powered assessment report
- [ ] Ekspor laporan per kelompok ke Docs
- [ ] Deploy ke Vercel
- [ ] Connect domain pointeach.asia

## 🔐 Environment Variables

Copy `.env.example` ke `.env.local` dan isi:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
SUPABASE_SERVICE_ROLE_KEY=xxxxx

# Google OAuth
NEXT_PUBLIC_GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxx

# Google APIs
GOOGLE_API_KEY=xxxxx
NEXT_PUBLIC_GOOGLE_PROJECT_ID=xxxxx
NEXT_PUBLIC_GOOGLE_LOCATION=us-central1
GOOGLE_APPLICATION_CREDENTIALS_JSON='{"type":"service_account",...}'

# App
NEXT_PUBLIC_APP_URL=https://pointeach.asia
NODE_ENV=development
```

## 🔑 Setup Google OAuth

1. Buka [Google Cloud Console](https://console.cloud.google.com)
2. Buat project baru: "Pointeach"
3. Enable APIs:
   - Google Drive API
   - Google Docs API
   - Google Sheets API
   - Vertex AI API
4. Buat OAuth 2.0 Client ID (Web application)
   - Authorized redirect URIs: `http://localhost:3000/auth/callback`
   - Copy `Client ID` dan `Client Secret`
5. Buat Service Account untuk Gemini & Google APIs
   - Download JSON key

## 📖 Dokumentasi

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Google Gemini API](https://ai.google.dev/docs)

## 🤝 Support

Untuk bantuan atau pertanyaan, hubungi tim development.

## 📄 License

Private project - Pointeach 2024
