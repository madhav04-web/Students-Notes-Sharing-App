# End-Semester Project Documentation & Report

**Project Title:** Student Notes Sharing Platform (StudyCloud)  
**Architecture:** 3-Tier Web Application (React.js Frontend + Express.js Backend + MongoDB Data Schemas)  
**Team Size:** 4 Members  

---

## 1. Executive Summary
The **Student Notes Sharing Platform** is a web-based application designed to centralize university study materials, lecture notes, exam prep guides, and past paper solutions. It resolves the problem of scattered notes across chat apps and drive links by providing an organized, searchable repository with faculty moderation, interactive PDF reading, and AI-powered study tools.

---

## 2. Key Modules & Features

### 2.1 Student Module
- **Notes Feed & Subject Categorization**: Filter study resources by core subjects (*Data Structures & Algorithms, Web Development, Database Systems, Operating Systems, Machine Learning*).
- **Search & Discovery**: Full-text search by title, topic, semester, or tags (e.g., `"Data Structures"`, `"SQL"`).
- **Interactive Document Reader**: Built-in multi-page viewer with zoom controls, page navigation, and download capabilities.
- **Engagement & Social Features**: Bookmark notes to personal collections, like notes, leave 5-star ratings, and post discussion comments.
- **AI Study Assistant**: Automatic instant AI note summarizer, core definitions breakdown, and interactive 3-question self-assessment practice quizzes.
- **Drag & Drop Upload Suite**: Upload notes (PDF/Text) with subject, topic, semester tags, and live AI quality pre-screening (plagiarism score & readability check).
- **User Dashboard**: Track uploaded notes and their moderation status (*Approved*, *Pending Admin Review*, *Needs Revision*).

### 2.2 Admin / Faculty Moderation Module
- **Moderation Queue**: Review student submissions, inspect PDF contents, and Approve or Reject with custom feedback reasons.
- **Content Management Library**: Filter, flag, or remove low-quality/inappropriate notes.
- **User Management**: View user registry, manage roles (*Student* vs *Faculty Admin*), and toggle account suspensions.
- **Analytics Dashboard**: Real-time stats for total uploaded notes, pending moderation count, and active user engagement.

---

## 3. System Architecture & Data Schemas

### 3.1 3-Tier Architecture
1. **Presentation Layer (Frontend)**: React.js + Lucide Icons + Custom Modern Glassmorphic CSS.
2. **Application Layer (Backend API)**: Node.js + Express.js REST API (`/api/notes`, `/api/auth`, `/api/admin`).
3. **Data Layer**: MongoDB / Mongoose ODM models.

### 3.2 Database Schemas (`backend/models/`)
- `User.js`: `username`, `name`, `email`, `password`, `role ('student' | 'admin')`, `avatar`, `createdAt`.
- `Note.js`: `title`, `subject`, `topic`, `description`, `fileUrl`, `uploadedBy`, `status ('approved' | 'pending' | 'rejected')`, `likesCount`, `savesCount`, `rating`.
- `Category.js`: `name`, `code`, `description`, `icon`.
- `Comment.js`: `noteId`, `userId`, `userName`, `commentText`, `createdAt`.
- `Like.js` & `SavedNote.js`: Unique user-to-note tracking indices.

---

## 4. Verification & Testing Results

| Test Case | Description | Result |
| :--- | :--- | :--- |
| **Vite Bundle Build** | Executed `npm run build` | ✅ PASSED (1800 modules transformed, 0 errors) |
| **Express API Endpoint** | Health check at `GET /api/health` | ✅ PASSED (Status 200 OK) |
| **Role Switching** | Toggled between Student & Admin profiles | ✅ PASSED (Instant UI permissions update) |
| **Note Upload & Moderation**| Submitted note as Student -> Approved by Admin | ✅ PASSED (Published to live feed) |
| **AI Summarizer & Quiz** | Triggered AI summary and practice quiz | ✅ PASSED (Interactive scoring verified) |

---

## 5. Conclusion
The Student Notes Sharing Platform fulfills all requirements specified in the End-Semester Project Guidelines and introduces advanced AI-assisted study tools, setting a high standard for academic web applications.
