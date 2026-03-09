# Planning Dialogue — one-shot-showcase

## Initial Idea (Mon Mar  9 10:16:05 AM EDT 2026)
We are building a website that showcases experimental projects and ideas that I launch through my separate development pipeline.

This task does NOT include modifying or rebuilding the pipeline. The pipeline already exists and will be updated separately to call the website’s API.

The goal of this project is to build the showcase website and a secure API endpoint that allows new projects to be added automatically.

⸻

Core Functionality

The website should:
 1. Display a gallery of projects
 2. Allow new projects to be added via a secure API endpoint
 3. Automatically generate a thumbnail image for each project using AI

⸻

Project Showcase Website

The site will act as a public portfolio of ideas and experiments.

Each project displayed on the site should include:
 • Project name
 • Short description
 • Link to the live project
 • Launch date
 • AI-generated thumbnail image

The homepage should show a grid or gallery of projects so visitors can quickly browse ideas.

Clicking a project should open the external link to the live application.

⸻

Secure Project Ingestion API

The site must include a secure API endpoint that allows a new project to be added programmatically.

Example endpoint:

POST /api/projects

This endpoint will be called by my external pipeline after a project is launched.

Security Requirement

The endpoint must be protected using a secret API key.

The request must include something like:

Authorization: Bearer PROJECT_API_SECRET

Requests without the correct key should be rejected.

⸻

Expected Payload

The endpoint should accept a JSON payload like:

{
  "name": "AI Volunteer Agents",
  "description": "Autonomous agents that coordinate volunteer work for local communities.",
  "url": "https://ai-volunteers.vercel.app",
  "launchDate": "2026-03-09"
}

Automatic Thumbnail Generation

When a new project is added:
 1. The server should call the getimg.ai API.
 2. The API should generate a visual thumbnail representing the idea.
 3. The generated image should be saved and associated with the project.
 4. That image should be displayed on the project card in the gallery.

The image prompt can be generated using the project name and description.

Example prompt:

“Modern startup concept illustration for an AI project called ‘AI Volunteer Agents’ that coordinates community volunteers using artificial intelligence, clean UI style, product launch thumbnail”

