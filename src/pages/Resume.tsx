import Navbar from "@/components/ui/navbar";

export default function Resume() {
  return (
    <div className="min-h-screen text-gray-900">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Resume</h1>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-xl text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--accent-coral)" }}
          >
            Download PDF
          </a>
        </div>

        <article className="space-y-10">
          {/* Contact */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2" style={{ color: "var(--accent-sky)" }}>
              Contact
            </h2>
            <p className="text-gray-600">
              <strong className="text-gray-900">Michael DeHart</strong>
              <br />
              Director of Product Management | AI/ML Platform Leader
            </p>
          </section>

          {/* Summary */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2" style={{ color: "var(--accent-coral)" }}>
              Summary
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Seasoned Product Leader with 14+ years of experience in launching large-scale AI/ML, B2C, B2B, and SaaS
              products, including growing a new business line from $0 to $20M in two years. Known for consistently driving
              year-over-year growth in customer acquisition, engagement, and revenue.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3">
              Empathetic leader with 5+ years of experience hiring and developing high-performing Product Managers.
              Currently leading the organization-wide transition to AI-powered products, defining AI product strategy,
              establishing AI product principles, identifying high-impact AI capabilities, and building an organizational AI
              roadmap. Actively developing AI-powered solutions projected to drive $21.5M in annual business value.
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ color: "var(--accent-sky)" }}>
              Experience
            </h2>
            <ul className="space-y-8">
              <li>
                <h3 className="font-bold text-gray-900">AI/ML Senior Manager, Product Management — CARFAX</h3>
                <p className="text-sm text-gray-500 mb-2">Centreville, VA · Dec 2023 – Present</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Leading the development of a custom, secure Employee AI Assistant, co-developed AI training, achieving 50% adoption within two weeks and driving an estimated $4.8M in annual efficiency savings.</li>
                  <li>Spearheaded the development of an AI-driven video generation system using image classification, text-to-speech, and text script generation, enabling the creation of 1.2M videos per month with a projected annual impact of $4.4M, leveraging both custom models and hosted enterprise AI services.</li>
                  <li>Creating a custom AI-powered search with sub-200ms latency, estimated to drive $3.1M in annual impact.</li>
                  <li>Developing an AI-powered analytical tool with chat-based access to billions of records via a custom RAG solution, yielding an estimated $2.1M in efficiency savings annually.</li>
                  <li>Designing and implementing an AI Development Platform with integrated guardrails, ensuring model-driven accuracy scoring, adherence to brand guidelines, and compliance with legal standards for AI-generated content.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Director of Product Management — CARFAX</h3>
                <p className="text-sm text-gray-500 mb-2">Centreville, VA · Nov 2019 – Dec 2023</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Hired and managed six high-performing Product Managers, creating a culture of growth and collaboration.</li>
                  <li>Supported team members' professional development, with two achieving significant career advancements during my tenure.</li>
                  <li>Oversaw the growth of CARFAX for Life, increasing sales by 210% & new users by 91%.</li>
                  <li>Established a company-wide initiative for Service Data Quality (within billions of service records) – 30% improvement.</li>
                  <li>Drove additional 56% user growth & 94% increase of monthly active users.</li>
                  <li>109% growth in Verified Customer Reviews.</li>
                  <li>Played a key role in recruiting, onboarding, and developing product managers across the organization.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Product Manager: Car Care — CARFAX</h3>
                <p className="text-sm text-gray-500 mb-2">Centreville, VA · Apr 2017 – Nov 2019</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Led the B2C & B2B Product Vision for the Car Care Program with millions of users.</li>
                  <li>Developed consumer experiences across multiple platforms (iOS, Android, Web & Email).</li>
                  <li>Drove 104% user growth & 121% increase of monthly active users.</li>
                  <li>Delivered 112% more consumer touch points; Average 40% unique open rate; Average 12% unique click rate; highest performing email with 53% open & 35% click rate.</li>
                  <li>Increased iOS app store rating from 3.9 to 4.8 out of 5.</li>
                  <li>Launched CARFAX for Life, the fastest growing revenue product line, adding millions of users – 65% increase.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Co-Founder / Head of Product — Tayamo</h3>
                <p className="text-sm text-gray-500 mb-2">International · Jan 2016 – Mar 2017</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Led a group of creative technologists building digital products.</li>
                  <li>Clients included: Southern California Public Radio, LA Financial Credit Union, LA DOT.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Product Manager — Cornerstone OnDemand</h3>
                <p className="text-sm text-gray-500 mb-2">Santa Monica, CA · Aug 2014 – Jan 2016</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Led products with 8+ million active users.</li>
                  <li>Solved complex problems across multiple industries and clients.</li>
                  <li>Analyzed and researched broader market trends, competitors, and industry analyst feedback.</li>
                  <li>Led cross-functional teams to ensure new solutions met customer requirements and commitments.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Technical Product Manager — UBM Canon</h3>
                <p className="text-sm text-gray-500 mb-2">Santa Monica, CA · May 2013 – Aug 2014</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Certified Scrum Product Owner / Project Manager for all digital products.</li>
                  <li>Rapid prototyping of upcoming sites, products, tools and platforms for stakeholders.</li>
                  <li>Managed the external custom Salesforce development team.</li>
                  <li>Worked closely with stakeholders to translate business requirements into technical specs.</li>
                </ul>
              </li>
              <li>
                <h3 className="font-bold text-gray-900">Director of Product Management — PwrdBy</h3>
                <p className="text-sm text-gray-500 mb-2">Santa Monica, CA · July 2011 – Apr 2013</p>
                <ul className="text-gray-600 text-sm leading-relaxed space-y-1 list-disc pl-5">
                  <li>Oversaw company operations with a focus on technology development.</li>
                  <li>Managed a team of web / mobile developers & facilitated partnerships and joint ventures.</li>
                  <li>Researched and developed new technology options and resources for nonprofits and social enterprises.</li>
                </ul>
              </li>
            </ul>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2" style={{ color: "var(--accent-coral)" }}>
              Skills
            </h2>
            <div className="text-gray-600 text-sm leading-relaxed space-y-3">
              <p>
                <strong className="text-gray-800">Specialties:</strong> Technical Product Management, AI/ML Strategy, AI-Powered Product Development, Strategic Roadmapping, Team Leadership, Strategic Communication, AI Program Management, Prompt Engineering, Usability Testing, Metrics-Driven Decision Making, Enterprise SaaS, Mobile App, B2B, and B2C Products.
              </p>
              <p>
                <strong className="text-gray-800">Leadership & Collaboration:</strong> Cross-Functional Team Leadership, Coaching and Mentorship (hiring, developing, and advancing product managers), Building High-Performing Teams, Partner Collaboration (Product, Engineering, Data Science, Design), Facilitating Alignment Across Distributed Teams, Executive Communication and Stakeholder Management.
              </p>
              <p>
                <strong className="text-gray-800">Platform Experience:</strong> AI/ML Development Platforms, Model-Driven Decision Making, AI Guardrails, RAG Systems, Text-to-Speech, Image Classification, Generative AI.
              </p>
              <p>
                <strong className="text-gray-800">Software & Tools:</strong> Jira, Confluence, Figma, AWS Bedrock, Azure OpenAI, OpenAI APIs, Hugging Face, Optimizely, MySQL, HTML/CSS, JavaScript.
              </p>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2" style={{ color: "var(--accent-sky)" }}>
              Education
            </h2>
            <ul className="space-y-4 text-gray-600 text-sm">
              <li>
                <strong className="text-gray-900">Ithaca College</strong>, Ithaca, New York
                <br />
                B.S. Television / Radio, 2005–2007 · Cumulative GPA 3.5
              </li>
              <li>
                <strong className="text-gray-900">Rochester Institute of Technology</strong>, Rochester, New York
                <br />
                Applied Networking and Systems Administration, 2003–2005 · Cumulative GPA 3.75, Dean's List 2003–2005
              </li>
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
