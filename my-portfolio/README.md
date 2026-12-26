# David Tandel - Personal Portfolio

A responsive personal developer portfolio built using **React.js, TypeScript, Vite, and CSS**. The portfolio showcases my professional background, technical skills, projects, education, extracurricular activities, and contact information through a clean dashboard-style interface.

## 🚀 Project Overview

The portfolio features a modern dashboard-style layout with a fixed sidebar, minimal navigation bar, and seven dedicated sections for presenting my professional, technical, and extracurricular journey.

**Current Progress:** Build responsive portfolio with seven sections.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| React Router DOM | Page navigation |
| Lucide React | UI icons |
| React Icons | Social and brand icons |
| Framer Motion | Page animations |
| CSS3 | Styling and responsive layouts |

## 📂 Project Structure

```text
Portfolio/
│
├── public/
│   └── David-Tandel-Resume.pdf
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Layout.tsx
│   │   └── SearchBar.tsx
│   │
│   ├── sections/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Activities.tsx
│   │   └── Contact.tsx
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 📌 Portfolio Sections

### 1. Home
- Professional introduction.
- Software engineering profile.
- Quick access to projects.
- Resume download option.
- GitHub and LinkedIn links.

### 2. About Me
- Personal and professional introduction.
- Technical skills and expertise.
- Programming languages.
- Frontend and backend technologies.
- Embedded systems and IoT technologies.

### 3. Experience
- Professional experience.
- Job responsibilities.
- Technical contributions.
- Employment timeline.

### 4. Projects

Showcase of technical projects, including:

- **Coal Mine IoT Monitoring System:** Environmental monitoring using connected sensors and embedded systems.
- **Digital Twin & Fleet Visualization:** Interactive 3D visualization with sensor integration and GPS positioning.
- **Invoice OCR Application:** Invoice information extraction using OCR and AI/ML concepts.

### 5. Education
- Academic qualifications.
- Certifications.
- Research work.
- Technical publications.

### 6. Activities – Beyond the Code
- Theatre and performing arts with Khoj Theatre.
- Teamwork and collaborative activities.
- Creative problem-solving and innovation.
- Writing and storytelling.
- Learning and personal growth.
- Community participation and engagement.

### 7. Contact
- Email contact information.
- LinkedIn profile.
- GitHub profile.
- Contact form with email-based submission.

## ✨ Features Implemented

- Responsive dashboard-style portfolio layout.
- Fixed dark-themed sidebar.
- Seven-section navigation.
- Active navigation highlighting.
- Minimal navbar with personal branding.
- Search bar for navigating portfolio sections.
- `Ctrl + K` keyboard shortcut for search.
- Search result dropdown.
- Mobile-responsive collapsible sidebar.
- Smooth page transitions using Framer Motion.
- Reusable React components.
- Resume download link.
- Social profile links.
- Contact form with `mailto:` integration.
- Dedicated extracurricular activities section.
- Activity cards with Lucide React icons and descriptive tags.
- Consistent card-based UI across portfolio sections.

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js (LTS version recommended).
- npm.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/DavidTandel/Portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🏗️ Build for Production

Generate the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

The portfolio is intended to be deployed using **Vercel**.

Deployment steps:

1. Push the project to GitHub.
2. Connect the GitHub repository to Vercel.
3. Configure the build command as `npm run build`.
4. Set the output directory as `dist`.
5. Deploy the application.

For React Router routes, configure an SPA rewrite so direct navigation to individual sections works correctly.

## 📈 Development Roadmap

Future improvements planned:

- [ ] Add professional project screenshots.
- [ ] Add detailed project descriptions and individual project pages.
- [ ] Integrate GitHub API to display repositories.
- [ ] Implement a functional contact form using an email service.
- [ ] Add dark/light theme switching.
- [ ] Improve search functionality to search project and skill content.
- [ ] Add technical blog section.
- [ ] Improve SEO and accessibility.
- [ ] Add a custom domain.
- [ ] Deploy the portfolio to Vercel.

## 👨‍💻 Author

**David Tandel**

Software Engineer | Full-Stack Development | Embedded Systems | IoT

- GitHub: [DavidTandel](https://github.com/DavidTandel)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/david-tandel)

---

⭐ If you find this project interesting, feel free to explore the repository and follow its development.

**Project Status:** Initial portfolio structure and seven sections implemented.