# 👋 Hey, I'm Luka Liebenthal

**Full-Stack Developer** passionate about modern web technologies and clean, maintainable codebases.

🌐 **Portfolio:** [luka-lta.dev](https://luka-lta.dev/)
💼 **LinkedIn:** [Luka Liebenthal](https://www.linkedin.com/in/luka-liebenthal-aa047931b/)

---

## 🚀 About This Project

My personal portfolio website — a place to showcase my projects, skills, and journey as a developer. Built with a modern tech stack to prioritize both performance and developer experience.

---

## 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| ▲ **Next.js** | App Router with static rendering, ISR and localized routes (`/de`, `/en`) |
| 🔷 **TypeScript** | Type safety for maintainable, error-resistant code |
| 🎨 **shadcn/ui** | Modern, accessible UI components |

---

## 📁 Project Structure

```text
├── src/
│   ├── app/            # Routes (app/[lang]/…) with colocated _components/_lib, sitemap, API route
│   ├── components/     # Shared UI (layout, theme, shadcn/ui)
│   ├── i18n/           # Locales and translations
│   ├── lib/            # Data access, metadata, helpers
│   └── proxy.ts        # Redirects paths without a language prefix
├── public/             # Static files (robots.txt, app-ads.txt, icons)
├── next.config.ts
└── tsconfig.json
```

---

## ⚙️ Setup & Installation

### Prerequisites

- **Node.js** `>= 22`
- **Bun**

### Run Locally

```bash
# Clone the repository
git clone https://github.com/luka-lta/luka-lta-frontend.git
cd portfolio

# Install dependencies
bun install

# Start the development server (http://localhost:3000)
bun run dev
```

### Create a Build

```bash
# Production build
bun run build

# Serve the build locally
bun run start
```

---

## ✨ Features

- 📱 **Responsive Design** – optimized for all screen sizes
- 🌙 **Dark Mode** – easy on the eyes
- ⚡ **Fast Load Times** – prerendered pages and self-hosted fonts
- 🌍 **Bilingual** – German and English under their own URLs
- ♿ **Accessible** – barrier-free UI components via shadcn/ui

---

## 📬 Contact

Want to collaborate or have any questions? Feel free to reach out!

- 🌐 [luka-lta.dev](https://luka-lta.dev/)
- 💼 [LinkedIn](https://www.linkedin.com/in/luka-liebenthal-aa047931b/)

---

<p align="center">
  Built with ❤️ by <a href="https://luka-lta.dev">Luka Liebenthal</a>
</p>