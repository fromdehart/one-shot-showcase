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


## User Feedback (Mon Mar  9 10:21:13 AM EDT 2026)
Let’s actually take this a step further one small thing there can be an optional video for each of the ideas that someone could watch. I think you still keep the thumbnail there but it’s just that there’s like a you know watch video button or something that can pull up something I’ll have hosted Elsewhere. It’ll just be an embed link that I can provide manually later. It won’t be automated cause I have to make it obviously.

The next thing like the big picture here is actually let’s turn this into my resume website so the homepage will be kind of like an overview of my work experience and who I am the this portfolio page will be kind of like the highlight so it’s like get to know Mike see his experiments kind of thing click over the portfolio page and so yeah let’s let’s make that update

## User Feedback (Mon Mar  9 10:34:46 AM EDT 2026)
- project should be order by newest first 
- I think getImg api returns base64 and we need to store it somewhere
- image ratio assumption is good
- just have space for an embed code I can copy its from the website VEED.io my plan is that I can put that directly in convex myself 
- below is the content for the homepage: 

Mike DeHart

Builder of products, stories, and systems that expand human possibility.

I’m a product leader in AI, a father of two curious girls, and a lifelong builder of ideas into reality.

For the past 14+ years I’ve helped teams launch and scale digital products used by millions — from early-stage startups to enterprise platforms. Today I focus on turning the potential of AI into real systems that create measurable value for organizations and the people who use them.  

I’m driven by curiosity — the urge to understand how things work and the resourcefulness to build something new with whatever tools are available.

Sometimes that means:

• building AI assistants and internal platforms
• designing systems that unlock insights from massive datasets
• helping teams turn emerging technology into real products
• creating stories for kids who deserve to see themselves as the hero

⸻

What I Care About

Human potential
Helping people find meaningful work, grow their careers, and unlock what they’re capable of.

Technology that serves people
AI is powerful, but the real opportunity is designing systems that augment human judgment, creativity, and connection.

Curiosity and possibility
From building AI tools to writing children’s books for my daughters, I believe the world improves when we create the things we wish existed.

⸻

My Work

I specialize in turning ambiguous ideas and emerging technology into real products.

Across my career I’ve led teams that have:

Built new businesses
Scaled a product from $0 to $20M in revenue in two years by identifying an unmet customer need and building the platform around it.  

Introduced AI across an enterprise product portfolio
Defined AI product strategy, built internal platforms and guardrails, and launched AI-powered capabilities projected to generate $20M+ in annual business impact.  

Turned massive data into usable products
Designed systems that allow users to query billions of records through conversational AI, making complex data accessible and actionable.  

Scaled experiences used by millions
Led B2C and SaaS platforms that dramatically increased user growth, engagement, and product adoption.  

My work sits at the intersection of product strategy, emerging technology, and real-world execution — where ideas become products that people actually use.

⸻

Outside of Work

You’ll usually find me:

• coaching my daughters’ soccer team
• biking or playing pickup sports
• traveling with my family (30+ countries so far)
• prototyping strange AI experiments
• writing stories about curiosity, courage, and entrepreneurship

Because the best ideas rarely happen at a desk.

⸻

Let’s Build Something Interesting

If you’re building something ambitious — especially at the intersection of AI, human potential, and meaningful products — I’d love to connect.
