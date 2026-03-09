import { Link } from "react-router-dom";
import Navbar from "@/components/ui/navbar";

export default function Index() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 py-20 sm:py-28">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
          Mike DeHart
        </h1>
        <p className="text-xl sm:text-2xl text-gray-300 mb-8 leading-relaxed">
          Builder of products, stories, and systems that expand human possibility.
        </p>
        <p className="text-gray-400 leading-relaxed mb-4">
          I've spent my career at the intersection of technology, creativity, and human potential — leading product teams, launching new ventures, and finding ways to use emerging tools to make things that actually matter to people.
        </p>
        <p className="text-gray-400 leading-relaxed mb-6">
          I believe the best products don't just solve problems — they open doors. They help people see what's possible, connect with each other in new ways, or simply make something difficult feel easy and even joyful.
        </p>
        <p className="text-gray-400 leading-relaxed mb-4">Sometimes that means:</p>
        <ul className="text-gray-400 space-y-2 mb-10 pl-4">
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-coral)" }}>•</span>
            <span>Building a product from scratch with a small, scrappy team</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-coral)" }}>•</span>
            <span>Transforming how a large organization thinks about AI</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-coral)" }}>•</span>
            <span>Turning messy data into something people can actually use</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-coral)" }}>•</span>
            <span>Telling a story that helps others see what you see</span>
          </li>
        </ul>
        <Link
          to="/portfolio"
          className="inline-block px-8 py-4 text-lg font-semibold rounded-2xl text-white shadow-lg hover:opacity-95 transition-opacity"
          style={{ backgroundColor: "var(--accent-coral)" }}
        >
          View My Experiments →
        </Link>
      </section>

      <div className="border-t border-gray-800" />

      {/* What I Care About */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10" style={{ color: "var(--accent-sky)" }}>
          What I Care About
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Human potential</h3>
            <p className="text-gray-400 leading-relaxed">
              I'm endlessly curious about what people are capable of when given the right tools, support, and environment. My most meaningful work has always been about expanding what feels possible — for individuals, teams, and communities.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Technology that serves people</h3>
            <p className="text-gray-400 leading-relaxed">
              I'm not interested in technology for its own sake. I care about what it enables — the doors it opens, the burdens it lifts, the connections it creates. AI, in particular, feels like one of the most important tools we've ever had for amplifying human capability, and I want to be part of using it well.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Curiosity and possibility</h3>
            <p className="text-gray-400 leading-relaxed">
              The best moments in my career have happened when I stayed genuinely curious — about users, about problems, about what might be true even if it's not obvious yet. I try to bring that same openness to everything I do.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-800" />

      {/* My Work */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--accent-coral)" }}>
          My Work
        </h2>
        <p className="text-gray-400 leading-relaxed mb-10">
          Over the past 15+ years, I've led products and teams across media, education, AI, and consumer technology. A few things I'm proud of:
        </p>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Built new businesses</h3>
            <p className="text-gray-400 leading-relaxed">
              Led product for two venture-backed startups from early stage through growth, including one that was acquired.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Introduced AI across an enterprise product portfolio</h3>
            <p className="text-gray-400 leading-relaxed">
              Owned AI product strategy and roadmap at a major media company, shipping features used by millions of people across multiple product lines.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Turned massive data into usable products</h3>
            <p className="text-gray-400 leading-relaxed">
              Built data products that translated complex behavioral and content signals into intuitive tools for creators, editors, and business teams.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Scaled experiences used by millions</h3>
            <p className="text-gray-400 leading-relaxed">
              Led redesigns and platform expansions that grew engagement and reach across large consumer products.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-800" />

      {/* Outside of Work */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6 text-white">
          Outside of Work
        </h2>
        <p className="text-gray-400 leading-relaxed mb-4">You'll usually find me:</p>
        <ul className="text-gray-400 space-y-2 mb-8 pl-4">
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-sky)" }}>•</span>
            <span>Experimenting with new AI tools and trying to build things faster than feels reasonable</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-sky)" }}>•</span>
            <span>Reading about history, psychology, and how humans make decisions</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-sky)" }}>•</span>
            <span>Hiking or being outside whenever possible</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-sky)" }}>•</span>
            <span>Cooking elaborate meals that may or may not turn out as planned</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1" style={{ color: "var(--accent-sky)" }}>•</span>
            <span>Watching my kids figure out the world and trying not to project too much onto what that means</span>
          </li>
        </ul>
        <p className="text-gray-400 leading-relaxed italic">
          Because the best ideas rarely happen at a desk.
        </p>
      </section>

      <div className="border-t border-gray-800" />

      {/* Let's Build Something Interesting */}
      <section className="max-w-3xl mx-auto px-6 py-16 pb-28">
        <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--accent-coral)" }}>
          Let's Build Something Interesting
        </h2>
        <p className="text-gray-400 leading-relaxed mb-8">
          I'm always interested in conversations about hard product problems, AI applications that could actually change things, and opportunities to work with people who care deeply about what they're building. If any of that resonates, I'd love to connect.
        </p>
        <a
          href="#" // TODO: replace with mailto: or LinkedIn URL
          className="inline-block px-8 py-4 text-lg font-semibold rounded-2xl text-white shadow-lg hover:opacity-95 transition-opacity"
          style={{ backgroundColor: "var(--accent-sky)" }}
        >
          Get in touch
        </a>
      </section>
    </div>
  );
}
