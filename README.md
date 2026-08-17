# Yash Mane — Developer Portfolio

A modern, interactive developer portfolio showcasing my projects, technical skills, research work, achievements, and journey as a Computer Science Engineering student.

The portfolio combines an animated frontend experience with a custom **Admin CMS** and **TORA**, an AI-powered portfolio assistant.

> **Live Portfolio:** Coming Soon

---

## About This Portfolio

This portfolio is designed to be more than a static personal website. It provides an interactive experience for exploring my development work, technical stack, projects, research, and professional journey.

The portfolio content is managed through a custom Admin CMS, allowing projects, skills, achievements, blogs, research, and other information to be updated without modifying the frontend source code.

---

## Key Features

- Interactive and responsive developer portfolio
- Modern animations and visual interactions
- Dynamic project showcase
- Technical skills and development stack
- Education and developer journey
- Achievements showcase
- Research paper integration
- Full research article view
- GitHub integration
- **TORA AI Portfolio Assistant**
- Protected Admin CMS
- Draft → Preview → Publish workflow
- Dynamic portfolio content using PostgreSQL
- Responsive experience across desktop and mobile

---

## TORA — AI Portfolio Assistant

**TORA** is an AI assistant integrated directly into the portfolio.

Visitors can interact with TORA to learn more about:

- My technical skills
- Projects
- Development experience
- Education and journey
- Research work
- Technologies I use
- Achievements
- Other verified portfolio information

TORA uses published portfolio information as its primary knowledge source and integrates AI capabilities through the Gemini API.

---

## Admin CMS

The portfolio includes a protected content-management system that allows portfolio information to be managed without editing frontend source code.

The Admin dashboard supports management of:

- Identity and Hero content
- Skills
- Projects
- Journey / Education
- Achievements
- Blogs and Research
- Social Links
- GitHub settings
- TORA Knowledge

Content follows a controlled publishing workflow:

**Draft → Preview → Publish**

This allows changes to be reviewed before they become visible on the public portfolio.

---

## Research

The portfolio includes my research work:

### Personal Finance Management System with AI Advisor

The research is presented through a structured web article along with access to the original research document.

The work explores a personal finance management system that combines expense management, financial analysis, and AI-assisted financial guidance.

---

## Tech Stack

### Frontend

- React.js
- JavaScript
- Vite
- HTML5
- CSS3
- Tailwind CSS
- Framer Motion
- Responsive Web Design

### Backend & APIs

- Node.js
- REST APIs
- Vercel Serverless Functions

### Database

- PostgreSQL
- Neon
- Prisma ORM

### AI

- Gemini API
- TORA AI Assistant
- AI API Integration

### Authentication & CMS

- bcrypt
- Signed HttpOnly Sessions
- Protected Admin APIs
- Draft / Preview / Publish Architecture

### Development Tools

- Git
- GitHub
- VS Code
- npm

---

## Run Locally

### Requirements

- Node.js 20+
- npm
- PostgreSQL / Neon

### Clone the Repository

```bash
git clone https://github.com/yashmane15/yash-mane-portfolio.git
cd yash-mane-portfolio
```

### Install Dependencies

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root.

Use `.env.example` as the reference.

Required server environment variables:

```env
DATABASE_URL="postgresql://..."
ADMIN_USERNAME="admin"
ADMIN_PASSWORD_HASH_B64="..."
SESSION_SECRET="..."
GEMINI_API_KEY="..."
```

Never commit your real `.env` file or production credentials to GitHub.

### Generate Prisma Client

```bash
npx prisma generate
```

### Check Database Status

```bash
npx prisma migrate status
```

### Start Development Server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:3000
```

---

## Admin Routes

```text
/admin/login
/admin
/admin/preview
```

Admin credentials and server secrets are configured using environment variables and are not stored in the repository.

---

## Production Build

```bash
npm run build
```

The production frontend is built using Vite.

---

## Deployment

The portfolio is designed for deployment using:

- **Vercel** — application hosting and serverless APIs
- **Neon PostgreSQL** — production database

Production environment variables should be configured securely through the deployment platform and must never be committed to the repository.

---

## Security

Sensitive configuration remains server-side, including:

- Database credentials
- Admin password hash
- Session secret
- Gemini API key

The `.env` file is excluded from version control.

Authentication uses protected Admin APIs and signed sessions for CMS access.

---

## Connect With Me

### GitHub

https://github.com/yashmane15

### LinkedIn

https://www.linkedin.com/in/yash-mane-21a81140a/

### LeetCode

https://leetcode.com/u/zJ6Eg6KP4R/

---

## Author

### Yash Mane

Computer Science Engineering student focused on **Full-Stack Development, Software Engineering, AI-powered applications, and building meaningful digital products**.

Always learning. Always building.
