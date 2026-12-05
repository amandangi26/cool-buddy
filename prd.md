# Product Requirements Document (PRD)
# AI Study Buddy — Your Personal AI Learning Companion

**Version:** 1.0  
**Product Name:** AI Study Buddy  
**Product Type:** AI-powered educational web application  
**Development Approach:** Incremental, phase-wise development  
**Deployment Platform:** Vercel  
**Backend Architecture:** Serverless  
**AI Provider:** Google Gemini API  
**Database:** Supabase PostgreSQL  
**Frontend:** Next.js, React, TypeScript, Tailwind CSS  
**Project Context:** AI User to AI Builder — KRYPTON Masterclass  
**Product Brand:** Vasudev AI

---

# 1. Product Overview

## 1.1 Introduction

AI Study Buddy is an intelligent, AI-powered learning platform designed to help students understand difficult concepts, prepare for examinations, generate study materials, practise questions, and manage their learning activities.

The application will act as a personal AI study companion rather than a conventional chatbot.

Students will be able to enter a topic, select their education level, and receive explanations tailored to their understanding. They can convert topics into notes, generate quizzes, create flashcards, plan study sessions, and maintain a personal learning library.

The platform will be developed incrementally, with each development phase introducing a new functional module.

The final product should be a complete, responsive, production-oriented web application that can be deployed on Vercel.

## 1.2 Vision

To make personalised, interactive, and accessible AI-assisted learning available to every student.

## 1.3 Mission

Help students move from passive information consumption to active learning through explanations, revision, practice, and measurable learning progress.

## 1.4 Core Product Philosophy

AI Study Buddy should follow this learning cycle:

1. **Understand:** Learn a concept through AI-powered explanations.
2. **Organise:** Convert information into structured notes.
3. **Practise:** Test knowledge using quizzes.
4. **Revise:** Reinforce understanding using flashcards.
5. **Plan:** Organise study goals and sessions.
6. **Improve:** Identify weak topics and focus on improvement.

The application should encourage genuine learning rather than simply generating AI responses.

---

# 2. Problem Statement

Students frequently use different platforms for learning, note-taking, revision, quizzes, and study planning.

This creates several problems:

- Students struggle to understand difficult concepts.
- Generic explanations are often unsuitable for their education level.
- Preparing revision notes takes considerable time.
- Students lack personalised practice material.
- Students may not understand why their answers are incorrect.
- Study plans are difficult to maintain consistently.
- Learning materials become scattered across multiple applications.
- Students often consume information without testing their understanding.

Existing general-purpose AI chatbots can answer questions, but they do not necessarily provide a structured learning workflow.

AI Study Buddy aims to solve these problems by combining multiple learning tools into one application.

---

# 3. Product Objectives

## 3.1 Primary Objectives

- Provide personalised AI-powered topic explanations.
- Generate structured study notes.
- Generate topic-based quizzes.
- Evaluate quiz answers and explain mistakes.
- Generate and manage flashcards.
- Help students organise study schedules.
- Maintain a personal learning library.
- Provide an accessible and responsive learning experience.
- Support multiple subjects, education levels, and languages.

## 3.2 Secondary Objectives

- Support document-based learning in a later phase.
- Provide personalised revision recommendations.
- Introduce learning analytics.
- Support different curriculum contexts.
- Make the platform extensible for future educational modules.

## 3.3 Non-Goals

The initial product is not intended to:

- Replace teachers or educational institutions.
- Guarantee examination results.
- Provide official examination predictions.
- Replace a complete Learning Management System.
- Host live video classes.
- Provide unrestricted access to copyrighted textbooks.
- Train a new foundation AI model.
- Operate as a social networking platform.

---

# 4. Target Audience

## 4.1 Primary Users

### School Students

Students who need:
- Simple explanations.
- Revision notes.
- Practice questions.
- Examination preparation.
- Study planning.

### College Students

Students who need:
- Detailed conceptual explanations.
- Technical subject assistance.
- Topic-based notes.
- Question generation.
- Revision resources.

### Self-Learners

Individuals learning programming, mathematics, science, languages, or other subjects independently.

## 4.2 Future Users

Teachers, mentors, tutors, and educational institutions may be supported through future versions.

---

# 5. Core Modules and Functional Requirements

The product will contain multiple modules. Each module will be implemented in its designated development phase.

## Module 1: Student Onboarding

**Phase:** 1

### Purpose

Understand the student's learning preferences and personalise the application experience.

### Features

- Welcome screen.
- Optional display name.
- Education level selection.
- Class or grade selection.
- Preferred language selection.
- Subject selection.
- Learning preference selection.
- Save preferences.
- Edit profile.

### Suggested Education Levels

- Middle School
- Secondary School
- Higher Secondary
- Undergraduate
- Postgraduate
- Self-Learning

### Requirements

- Onboarding should be simple and quick.
- Users should be able to skip optional information.
- Preferences must be editable.
- The AI Tutor should use these preferences when generating explanations.
- Do not collect unnecessary personal information.

---

## Module 2: Student Dashboard

**Phase:** 1

### Purpose

Provide a central place for students to access learning tools and understand their recent learning activity.

### Dashboard Sections

1. Welcome section.
2. Learning profile summary.
3. Quick action cards.
4. Continue learning.
5. Recent activity.
6. Saved resources.
7. Upcoming study tasks.
8. Basic progress summary.

### Quick Actions

- Explain a Topic.
- Generate Notes.
- Create a Quiz.
- Create Flashcards.
- Plan Study Session.

### Requirements

- Dashboard content should be based on actual user data.
- Display useful empty states for new users.
- Do not show fabricated statistics.
- Dashboard should work well on mobile and desktop.

---

## Module 3: AI Tutor

**Phase:** 2

### Purpose

Provide an interactive AI-powered tutor that explains concepts according to the student's learning level.

### Inputs

- Subject.
- Topic.
- Education level.
- Class or grade.
- Preferred language.
- Explanation style.

### Explanation Styles

1. Simple Explanation.
2. Step-by-Step Explanation.
3. Example-Based Explanation.
4. Exam-Focused Explanation.
5. Detailed Conceptual Explanation.

### AI Response Structure

Each explanation should contain:

- Topic title.
- Short introduction.
- Concept overview.
- Important concepts.
- Detailed explanation.
- Practical examples.
- Common mistakes.
- Key takeaways.
- Quick revision summary.

### Interactive Features

- Ask a follow-up question.
- Explain more simply.
- Provide another example.
- Explain step by step.
- Save explanation.
- Copy explanation.

### AI Tutor Behaviour

The AI must:

- Adapt its response to the selected education level.
- Avoid unnecessarily complicated language for younger students.
- Use relevant examples.
- Ask clarification when the topic is ambiguous.
- Avoid fabricated references and textbook page numbers.
- Clearly communicate uncertainty.
- Avoid presenting AI-generated information as guaranteed fact.

### Acceptance Criteria

- Valid topics produce structured explanations.
- Empty topics are rejected.
- API errors preserve user input.
- Follow-up questions use the correct conversation context.
- One user's conversation must never be exposed to another user.
- AI API credentials remain server-side.

---

## Module 4: Smart Notes Generator

**Phase:** 3

### Purpose

Automatically generate structured study notes from topics or student-provided text.

### Input Methods

- Enter a topic.
- Paste study material.
- Use a saved AI Tutor explanation.

### Note Formats

1. Quick Revision Notes.
2. Detailed Notes.
3. Bullet Point Summary.
4. Important Definitions.
5. Key Concepts.
6. Examination Preparation Notes.
7. Short Notes.

### Output Structure

- Title.
- Introduction.
- Main headings.
- Subheadings.
- Definitions.
- Important points.
- Examples.
- Key takeaways.
- Final summary.

### Features

- Generate notes.
- Copy notes.
- Edit notes.
- Save notes.
- Rename notes.
- Delete notes.
- Reopen saved notes.

### Acceptance Criteria

- Notes must be structured and readable.
- User-provided text must be treated as untrusted content.
- The application must not claim to have accessed external material that was not provided.
- Saved notes must belong to the correct user.
- Copy and edit functionality must work.

---

## Module 5: Quiz & Practice Arena

**Phase:** 4

### Purpose

Allow students to test their knowledge using AI-generated practice questions.

### Quiz Configuration

- Subject.
- Topic.
- Difficulty.
- Number of questions.
- Question type.

### Difficulty Levels

- Easy.
- Medium.
- Hard.
- Mixed.

### Question Types

Initial version:

- Multiple Choice Questions (MCQs).

Future extensions:

- True or False.
- Fill in the Blanks.
- Short Answer.
- Descriptive Questions.

### Quiz Interface

- Display one question at a time or a clear question list.
- Display answer options.
- Allow answer selection.
- Provide next and previous navigation.
- Display question progress.
- Allow quiz submission.
- Prevent correct answers from being revealed before submission.

### Results Screen

Display:

- Total questions.
- Correct answers.
- Incorrect answers.
- Unanswered questions.
- Final score.
- Percentage.
- Explanation for each answer.
- Suggested revision topics.

### Additional Features

- Retake quiz.
- Generate a new question set.
- Save quiz.
- Save quiz attempt.
- View previous results.

### Acceptance Criteria

- AI-generated quiz data must be validated.
- Question identifiers must be stable.
- Correct answers must remain hidden until submission.
- Scoring must be deterministic.
- Ambiguous questions must not silently receive a guessed correct answer.
- Results must be associated with the correct user.

---

## Module 6: Flashcards & Revision

**Phase:** 5

### Purpose

Help students memorise important concepts through interactive flashcards.

### Features

- Generate flashcards from a topic.
- Generate flashcards from saved notes.
- Front and back card interaction.
- Shuffle cards.
- Previous and next navigation.
- Mark as "Know This".
- Mark as "Need Practice".
- Save flashcard decks.
- Edit flashcards.
- Delete decks.
- Track review history.

### Flashcard Structure

Each flashcard should contain:

- Card ID.
- Question or concept.
- Answer or explanation.
- Subject.
- Topic.
- Difficulty.

### Future Enhancement

Introduce a spaced-revision schedule that recommends when to revisit cards.

The application must not claim scientifically precise spaced repetition unless a validated algorithm is implemented.

---

## Module 7: Study Planner

**Phase:** 6

### Purpose

Help students create and maintain structured study schedules.

### Features

- Create study tasks.
- Edit tasks.
- Delete tasks.
- Mark tasks completed.
- Set study dates.
- Set estimated study duration.
- Select priority.
- Organise tasks by subject.
- Daily schedule.
- Weekly schedule.

### Task Properties

- Task title.
- Subject.
- Topic.
- Description.
- Due date.
- Estimated duration.
- Priority.
- Completion status.

### Focus Timer

Optional functionality:

- Start timer.
- Pause timer.
- Resume timer.
- Reset timer.
- Record completed session.

The timer should calculate elapsed time using timestamps, rather than assuming browser timer intervals always execute accurately.

### Progress

Display progress only when based on actual recorded activity.

---

## Module 8: My Study Library

**Phase:** 7

### Purpose

Provide a central library for all student-generated learning resources.

### Supported Resources

- AI explanations.
- Study notes.
- Quizzes.
- Flashcard decks.
- Study materials.

### Features

- Search resources.
- Filter by type.
- Filter by subject.
- Sort by date.
- Open saved content.
- Delete content.
- Organise learning material.

### Requirements

- Library resources must be private.
- Users must only access their own resources.
- Deleted resources should no longer be accessible.
- Search should be efficient.

---

## Module 9: Document-Based Learning

**Phase:** 7 — Optional extension

### Purpose

Allow students to learn from their own study materials.

### Potential Features

- PDF upload.
- Text extraction.
- Document summarisation.
- Ask questions about a document.
- Generate notes from documents.
- Generate quizzes from documents.
- Retrieve relevant document sections.

### Technical Considerations

- Secure file storage.
- File type validation.
- File size limits.
- Private document access.
- Text extraction.
- Chunking.
- Embeddings.
- Retrieval-Augmented Generation (RAG).
- Source references to uploaded document sections.

This module must not be enabled until secure upload and retrieval have been implemented and tested.

---

## Module 10: Settings & Personalisation

**Phase:** 1 onwards

### Features

- Edit profile.
- Update education level.
- Change preferred language.
- Manage subjects.
- Account settings.
- Privacy information.
- Data deletion options.
- Sign out.

---

# 6. Development Roadmap

The application must be developed in the following phases.

| Phase | Development Scope | Expected Result |
|---|---|---|
| Phase 0 | Project foundation | Deployable application skeleton |
| Phase 1 | Onboarding and dashboard | Personalised student workspace |
| Phase 2 | AI Tutor | Working AI learning assistant |
| Phase 3 | Smart Notes | AI-powered notes generation |
| Phase 4 | Quiz Arena | Interactive practice and scoring |
| Phase 5 | Flashcards | Revision system |
| Phase 6 | Study Planner | Study task and focus management |
| Phase 7 | Library and documents | Personal learning resource centre |
| Phase 8 | Production hardening | Secure, tested production release |

## Phase 0: Project Foundation

Tasks:

- Initialise Next.js.
- Configure TypeScript.
- Configure Tailwind CSS.
- Create the main layout.
- Create navigation.
- Create reusable UI components.
- Create responsive design tokens.
- Configure environment variables.
- Create health-check API.
- Prepare Vercel deployment.
- Create README documentation.

Completion criteria:

- Application runs locally.
- Production build succeeds.
- Vercel deployment succeeds.
- Health endpoint works.
- No secrets are exposed.

## Phase 1: Onboarding & Dashboard

Tasks:

- Create onboarding.
- Create student preferences.
- Create dashboard.
- Add quick actions.
- Add empty states.
- Add profile settings.
- Configure persistence or clearly labelled guest mode.

Completion criteria:

- Onboarding works.
- Preferences can be edited.
- Dashboard displays real or clearly empty data.
- Responsive layout works.

## Phase 2: AI Tutor

Tasks:

- Integrate Gemini API.
- Create serverless AI endpoint.
- Build tutor interface.
- Implement structured responses.
- Add follow-up conversations.
- Add explanation actions.
- Add loading and error states.

Completion criteria:

- Real AI response works.
- API key is protected.
- Invalid input is handled.
- API failures are handled.
- AI output is validated.

## Phase 3: Smart Notes

Tasks:

- Build notes interface.
- Add note formats.
- Integrate AI generation.
- Add copy and edit functionality.
- Save notes.
- Display saved notes.

Completion criteria:

- Notes generation works.
- Copy works.
- Edit works.
- Persistence works where configured.
- Previous features still work.

## Phase 4: Quiz Arena

Tasks:

- Build quiz configuration.
- Generate MCQs.
- Validate generated questions.
- Build quiz-taking interface.
- Implement answer submission.
- Calculate results.
- Display explanations.
- Save attempts.

Completion criteria:

- Quiz generation works.
- Scoring is accurate.
- Correct answers are hidden until submission.
- Results persist securely.

## Phase 5: Flashcards

Tasks:

- Generate flashcard decks.
- Build interactive cards.
- Implement shuffle.
- Add review status.
- Save review history.

Completion criteria:

- Flashcards work on desktop and mobile.
- Review actions work.
- Data persists correctly.

## Phase 6: Study Planner

Tasks:

- Implement task CRUD.
- Create daily and weekly views.
- Add priority and dates.
- Add focus timer.
- Record completed sessions.

Completion criteria:

- Tasks can be managed.
- Date handling is correct.
- Timer works reliably.
- Progress uses actual records.

## Phase 7: Study Library & Documents

Tasks:

- Build library.
- Add search and filters.
- Add resource management.
- Optionally add secure document processing.
- Add document-based question answering.

Completion criteria:

- Saved content can be retrieved.
- User ownership is enforced.
- Document access is private.
- Upload validation works if uploads are enabled.

## Phase 8: Production Readiness

Tasks:

- Accessibility audit.
- Security audit.
- API rate limiting.
- Error handling.
- Performance optimisation.
- Monitoring.
- Privacy policy.
- Terms of use.
- AI disclaimer.
- Data deletion flow.
- End-to-end testing.
- Deployment verification.

Completion criteria:

- Core workflows pass.
- No known critical security defects remain.
- Previous modules work together.
- Production deployment is verified.

---

# 7. Technical Architecture

## 7.1 Architecture Overview

AI Study Buddy must use a serverless architecture.

The application will use Next.js for both the frontend and backend route handlers.

Vercel will host the frontend and execute backend API routes as serverless functions.

No continuously running Express server or VPS should be required.

## 7.2 Recommended Technology Stack

| Layer | Technology |
|---|---|
| Frontend framework | Next.js |
| UI library | React |
| Programming language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Validation | Zod |
| AI | Google Gemini API |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Hosting | Vercel |
| Testing | Vitest |
| E2E Testing | Playwright |
| Version Control | Git and GitHub |

## 7.3 Architecture Flow

```text
Student
   |
   v
Next.js Frontend
   |
   v
Next.js Serverless API Routes
   |
   +----------------------+
   |                      |
   v                      v
Gemini API           Supabase
   |                      |
   v                      v
AI Responses          Persistent Data
   |                      |
   +----------+-----------+
              |
              v
        Frontend UI
```

## 7.4 Serverless Requirements

- All backend functionality must use serverless-compatible route handlers.
- No permanently running server.
- No in-memory persistence.
- No local filesystem dependency for user data.
- No assumptions about persistent function instances.
- All durable information must be stored in a hosted database or object storage.
- AI requests must have bounded execution time and output size.
- Long-running document processing must be deferred or handled using an approved asynchronous architecture.

---

# 8. Suggested Project Structure

```text
ai-study-buddy/
│
├── app/
│   ├── (marketing)/
│   │   └── page.tsx
│   │
│   ├── (app)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── tutor/
│   │   │   └── page.tsx
│   │   │
│   │   ├── notes/
│   │   │   └── page.tsx
│   │   │
│   │   ├── quizzes/
│   │   │   └── page.tsx
│   │   │
│   │   ├── flashcards/
│   │   │   └── page.tsx
│   │   │
│   │   ├── planner/
│   │   │   └── page.tsx
│   │   │
│   │   ├── library/
│   │   │   └── page.tsx
│   │   │
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── api/
│   │   ├── health/
│   │   │   └── route.ts
│   │   ├── tutor/
│   │   ├── notes/
│   │   ├── quizzes/
│   │   ├── flashcards/
│   │   ├── tasks/
│   │   └── library/
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── dashboard/
│   ├── tutor/
│   ├── notes/
│   ├── quizzes/
│   ├── flashcards/
│   └── planner/
│
├── lib/
│   ├── ai/
│   ├── auth/
│   ├── db/
│   ├── validation/
│   ├── rate-limit/
│   └── utils/
│
├── types/
├── tests/
├── public/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── PRD.md
```

Only implement the modules belonging to the current phase. Avoid creating fake functionality for future modules.

---

# 9. API Requirements

All APIs must be implemented using Next.js serverless route handlers.

## Initial API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET/PATCH | `/api/profile` | Student preferences |
| POST | `/api/tutor/explain` | Generate explanations |
| POST | `/api/tutor/chat` | Follow-up conversation |
| POST | `/api/notes/generate` | Generate notes |
| GET/POST | `/api/notes` | List and save notes |
| PATCH/DELETE | `/api/notes/[id]` | Update or delete notes |
| POST | `/api/quizzes/generate` | Generate quiz |
| POST | `/api/quizzes/[id]/submit` | Submit quiz |
| GET | `/api/quizzes/[id]/results` | Retrieve results |
| GET/POST | `/api/flashcards` | Manage flashcards |
| GET/POST | `/api/tasks` | Manage study tasks |
| GET | `/api/library` | Search saved resources |

Only create endpoints when the associated feature is implemented.

## API Standards

Every endpoint must:

- Validate incoming requests.
- Use appropriate HTTP status codes.
- Return predictable JSON responses.
- Handle provider failures.
- Avoid leaking internal errors.
- Apply rate limits where necessary.
- Verify authentication where required.
- Check ownership of user data.
- Avoid trusting client-supplied user IDs.

### Standard Error Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please enter a valid topic.",
    "requestId": "generated-request-id"
  }
}
```

---

# 10. Database Design

Use Supabase PostgreSQL for persistent application data.

## 10.1 Profiles Table

| Column | Type |
|---|---|
| id | UUID |
| display_name | TEXT |
| education_level | TEXT |
| grade | TEXT |
| preferred_language | TEXT |
| subjects | JSONB |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

The profile ID should correspond to the authenticated user's ID.

## 10.2 Study Items Table

Stores saved explanations, notes, quizzes, and flashcard decks.

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| item_type | TEXT |
| title | TEXT |
| content | JSONB |
| subject | TEXT |
| topic | TEXT |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

## 10.3 Quiz Attempts Table

| Column | Type |
|---|---|
| id | UUID |
| quiz_item_id | UUID |
| user_id | UUID |
| answers | JSONB |
| score | INTEGER |
| total_questions | INTEGER |
| feedback | JSONB |
| completed_at | TIMESTAMP |

## 10.4 Study Tasks Table

| Column | Type |
|---|---|
| id | UUID |
| user_id | UUID |
| title | TEXT |
| subject | TEXT |
| topic | TEXT |
| due_at | TIMESTAMP |
| estimated_minutes | INTEGER |
| priority | TEXT |
| status | TEXT |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

## 10.5 Flashcard Reviews Table

| Column | Type |
|---|---|
| id | UUID |
| deck_item_id | UUID |
| user_id | UUID |
| card_id | TEXT |
| rating | TEXT |
| reviewed_at | TIMESTAMP |
| next_review_at | TIMESTAMP |

## Database Security

- Enable Row Level Security.
- Restrict user-owned records to their authenticated owner.
- Verify database policies.
- Never expose service-role credentials.
- Test access using at least two separate accounts.
- Check ownership on every update and delete operation.

---

# 11. AI Integration Requirements

Use Google Gemini API for AI-powered features.

## 11.1 AI Integration

AI requests must be made through server-side API routes.

Never call Gemini directly from browser code using a private API key.

## 11.2 AI Tutor Prompt Behaviour

The tutor should behave as a patient educational assistant.

It should:

- Explain concepts accurately and clearly.
- Adjust complexity based on the student's level.
- Use examples.
- Break difficult concepts into smaller parts.
- Encourage understanding rather than memorisation alone.
- State uncertainty when necessary.
- Avoid fabricated citations.

## 11.3 Structured Output

Where possible, request structured output and validate it using Zod.

Example:

```json
{
  "title": "Photosynthesis",
  "overview": "Short introduction",
  "keyConcepts": [
    {
      "term": "Chlorophyll",
      "definition": "..."
    }
  ],
  "steps": [
    "First step",
    "Second step"
  ],
  "example": "Example explanation",
  "commonMistakes": [
    "Common mistake"
  ],
  "recap": [
    "Important takeaway"
  ]
}
```

AI output must never be blindly trusted.

Invalid output must be rejected or safely handled.

Do not render arbitrary model-generated HTML.

---

# 12. Security Requirements

Security is a mandatory requirement, not an optional final enhancement.

- Store API keys in environment variables.
- Keep private credentials server-side.
- Never commit secrets.
- Validate user input.
- Validate AI output.
- Implement authentication for private data.
- Implement ownership checks.
- Configure database RLS.
- Apply rate limiting.
- Limit input size and generated output.
- Handle API timeouts.
- Prevent cross-user data access.
- Do not expose stack traces.
- Do not log unnecessary personal information.
- Treat pasted text and uploaded documents as untrusted input.
- Provide privacy information.
- Provide a data deletion mechanism when persistent accounts are implemented.

---

# 13. Non-Functional Requirements

## Performance

- Fast initial page load.
- Optimised assets.
- Responsive loading indicators.
- Bounded AI request sizes.
- Avoid unnecessary client-side JavaScript.

## Reliability

- Graceful AI failure handling.
- Retry actions.
- Useful error messages.
- Preserve user input after failures.
- Stable database operations.

## Accessibility

- Semantic HTML.
- Keyboard navigation.
- Accessible labels.
- Visible focus states.
- Sufficient contrast.
- Reduced-motion support.

## Maintainability

- TypeScript.
- Modular components.
- Shared validation.
- Reusable API utilities.
- Documented environment variables.
- Automated tests.
- Clear development instructions.

---

# 14. Testing Requirements

Every phase must be tested independently.

## Required Checks

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

Run the scripts that exist in the project. Add missing scripts where appropriate.

## Core User Journeys

1. Open the application.
2. Complete onboarding.
3. Open the dashboard.
4. Generate an AI explanation.
5. Ask a follow-up question.
6. Generate study notes.
7. Save and reopen notes.
8. Generate a quiz.
9. Submit answers.
10. View results.
11. Save a flashcard deck.
12. Create a study task.
13. Find resources in the Library.

## Security Tests

- Invalid API request.
- Missing API key.
- AI provider error.
- Rate-limit enforcement.
- Unauthenticated private request.
- User A attempting to access User B's data.
- Invalid generated JSON.
- Excessively long input.

---

# 15. Deployment Requirements

The application must be deployable on Vercel.

## Deployment Architecture

- Frontend: Vercel.
- Backend: Vercel serverless route handlers.
- AI: Google Gemini API.
- Database: Supabase.
- Authentication: Supabase Auth.

## Environment Variables

Example:

```env
GEMINI_API_KEY=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_ROLE_KEY=
```

Private keys must remain server-only.

The Supabase public/anon key can be used in client-side code only with correctly configured RLS and policies.

## Deployment Steps

1. Push the project to GitHub.
2. Connect the repository to Vercel.
3. Configure environment variables.
4. Configure the database.
5. Deploy the application.
6. Test the deployed health endpoint.
7. Test real AI requests.
8. Test database operations.
9. Verify authentication and ownership.
10. Configure a custom domain if required.

## Important Serverless Constraints

- Do not use Express as a persistent server.
- Do not store permanent data in local files.
- Do not depend on function memory across requests.
- Do not assume background tasks continue after a response.
- Review the current Vercel plan's function limits.
- Use an approved external storage or asynchronous processing service if future features require it.

---

# 16. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| AI-generated incorrect information | Structured prompts, validation, disclaimers |
| API quota exhaustion | Rate limits, output budgets, monitoring |
| Invalid AI responses | Schema validation and safe errors |
| Data leakage | Authentication, RLS, ownership checks |
| Project scope becoming too large | Strict phase-wise development |
| Serverless timeout | Bounded requests and execution-aware design |
| File upload vulnerabilities | Defer uploads until secure handling is ready |
| Provider downtime | Graceful failure and retry handling |

---

# 17. Success Metrics

For the live masterclass:

- Application deploys successfully.
- Students can access the dashboard.
- AI Tutor generates a useful explanation.
- Notes generation works.
- Quiz generation works if included in the session.
- The application works on mobile.
- No API credentials are exposed.

For a later public beta:

- First explanation completion rate.
- Notes generation rate.
- Quiz completion rate.
- Return visits.
- Saved learning resources.
- AI request success rate.
- User feedback on explanation quality.
- Error and abuse rates.

---

# 18. Recommended Live Session Scope

Do not attempt to build every module during a single session.

The recommended live-session implementation is:

1. Phase 0 — Project foundation.
2. Phase 1 — Onboarding and dashboard.
3. Phase 2 — AI Tutor.
4. Phase 3 — Basic Smart Notes.

If time permits, demonstrate the first version of Quiz Arena.

The remaining modules should be developed in later phases.

A smaller working product is better than a large interface containing non-functional features.

---

# 19. Definition of Done

A feature is complete only when:

- The UI is implemented.
- The API works where applicable.
- Input validation is present.
- Error handling is implemented.
- Loading and empty states work.
- The feature is responsive.
- Automated checks pass.
- Manual testing is completed or limitations are documented.
- Previous modules still work.
- Documentation is updated.

---

# 20. Final Product Principle

AI Study Buddy must be developed as a sequence of reliable, testable, and deployable releases.

The AI model is only one part of the product.

The actual product value comes from combining intelligent explanations, revision, practice, planning, and a consistent learning experience.

**Build small. Test thoroughly. Deploy continuously. Improve phase by phase.**