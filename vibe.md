# 📘 AI Prompt: Generate Documentation for Storyblok Integration in Nuxt and Next.js

## 🎯 Objective
Create a technical documentation page that explains how to integrate **Storyblok** with **Nuxt** and **Next.js**. The page will guide developers through the process of installing, setting up, and implementing Storyblok in both frameworks.

The documentation must be structured into **three main sections**:
1. **Getting Started**
2. **Nuxt Guide**
3. **Next.js Guide**

Each framework guide should include logical subsections for:
- **Installation**
- **Setup**
- **Implementation** (broken down into multiple clearly defined subsections or steps)

---

## 🧱 Structure Requirements

### 1. Getting Started
**Goal:** Provide a brief introduction and orientation for readers.

- Write a concise and friendly welcome paragraph (3–5 sentences) explaining what Storyblok is and what this guide covers.
- Describe the purpose of the page and the difference between the two frameworks covered (Nuxt & Next.js).
- Include clear links or navigation hints to the “Nuxt” and “Next.js” sections (can be anchor links or callouts).
- Add a short list of prerequisites (e.g., Node.js LTS version, Git installed, access to the Storyblok platform).

**Example Outline:**
```markdown
## Getting Started
### Overview
### Prerequisites
### Framework-specific Guides
- [Nuxt Guide](#nuxt)
- [Next.js Guide](#next)
```

---

### 2. Nuxt Guide
Provide a **comprehensive, step-by-step** integration tutorial for **Nuxt 3**.  
Every subsection should include **code examples**, **file path indications**, and context around what the developer is doing and why.

**Subsections:**
1. **Installation**
   - Commands to create a new Nuxt app (e.g., `npx nuxi init` or `npx create-nuxt-app`).
   - Commands to install required Storyblok packages (`@storyblok/nuxt`, `@storyblok/js`).
   - (Optional) installation of a CSS framework like Tailwind.
   - Show expected `package.json` snippet after installation.

2. **Setup**
   - Instructions for creating a `.env` file and storing the Storyblok public token.
   - Show how to register the Storyblok Nuxt module in `nuxt.config.ts`.
   - Example configuration section in code.
   - Describe running the dev server and verifying connection with Storyblok (e.g., `npm run dev` + API log check).
   - Add mention of default visual editor preview configuration.

3. **Implementation**
   - Explain how to dynamically render Storyblok content using the `<StoryblokComponent />`.
   - Show default folder structure for a Nuxt project (`pages`, `components`, `storyblok`).
   - Walk through implementation examples:
     - Fetching data via `useAsyncData()` or `fetch()`.
     - Creating and registering Storyblok components (Hero, Page wrapper, etc.).
     - Handling relations and rich text rendering.
   - Include short notes about deploying Nuxt projects (e.g., on Vercel or Netlify).

**Formatting Tips:**
- Use fenced code blocks for CLI commands and code snippets.
- Use Markdown callouts for hints or warnings (like environment variable security).

---

### 3. Next.js Guide
Provide equivalent detailed guidance for **Next.js**.

**Subsections:**
1. **Installation**
   - Commands to create a new Next.js app (`npx create-next-app@latest`).
   - Installing Storyblok packages (`storyblok-js-client` or `@storyblok/react`).
   - Explanation of TypeScript setup if applicable.
   - Example of project directory after install.

2. **Setup**
   - Show `.env.local` configuration for Storyblok API token.
   - Explain creating a helper or service file to initialize Storyblok client.
   - Describe folder structure (`pages`, `components`, etc.).
   - Setup of Storyblok preview URL for Visual Editor.

3. **Implementation**
   - Fetching stories in Next.js (using `getStaticProps`, `getServerSideProps`, or `fetch()`).
   - Rendering Storyblok components dynamically (`<StoryblokComponent />` in React).
   - Example of using relations, assets, and rich text rendering.
   - Demonstrate adding a simple Hero or Page component.
   - Optional section: deploying on Vercel and connecting Storyblok Visual Editor.

---

## ✍️ Writing Guidelines

- Use **Markdown syntax** for structure (headers, lists, code).
- Provide **example code snippets** in fenced blocks with language indicators (` ```bash`, ` ```ts`, ` ```js`).
- Use **consistent terminology** between the two frameworks for parity.
- Keep explanations **clear, concise, and developer-focused**.
- Highlight key Storyblok features (visual editor, relation fields, datasources) when relevant.
- Maintain a professional, documentation tone — do not use marketing language.

---

## 📄 Output Requirements

- The final output should be a **single Markdown document**.
- Each of the three sections must start with an H2 (`##`) header.
- Subsections under each framework should use H3 or H4 headers (`###`, `####`).
- Include inline links (e.g., `[Nuxt Guide](#nuxt)`).
- Ensure all code examples are properly formatted and executable.
- Verify consistency in section naming across Nuxt and Next parts.

---

## ✅ Example of High-Level Outline

```markdown
# Storyblok Integration Guide (Nuxt & Next.js)

## Getting Started
### Overview
### Prerequisites
### Framework-specific Guides
- [Nuxt Guide](#nuxt)
- [Next.js Guide](#next)

## Nuxt
### Installation
### Setup
### Implementation
#### Create a Storyblok Client
#### Dynamic Rendering
#### Component Example (Hero)
#### Deployment

## Next.js
### Installation
### Setup
### Implementation
#### Create a Storyblok Client
#### Dynamic Rendering
#### Component Example (Hero)
#### Deployment
```

---

## 🎯 Deliverable
Your output should be a **ready-to-publish Markdown documentation page**.  
It should be easy to navigate, accurate for current versions of Storyblok, Nuxt 3, and Next.js, and ready for developer onboarding.

---

---

Would you like me to follow up with an actual **filled-out version** of these docs sections (real content & code examples) using this prompt as blueprint? That would give you a full base to publish directly to your docs site or repo.