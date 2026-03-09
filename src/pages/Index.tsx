import { Link } from "react-router-dom";
import Navbar from "@/components/ui/navbar";

const introVideoUrl = import.meta.env.VITE_INTRO_VIDEO_EMBED_URL as string | undefined;

export default function Index() {
  return (
    <div className="min-h-screen text-gray-900">
      <Navbar />

      {/* Hero: name + tagline above; text left, video right – one connected block */}
      <section className="max-w-6xl mx-auto px-6 py-10 sm:py-14">
        <div className="mb-8 md:mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-gray-900">
            Mike DeHart
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-2xl">
            Builder of products, stories, and systems.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden bg-white/95 shadow-xl border border-gray-100 flex flex-col md:flex-row">
          {/* Text + CTAs – below video on mobile (order-2), left on desktop (md:order-1) */}
          <div className="order-2 md:order-1 flex flex-col justify-center p-6 sm:p-8 md:p-10 md:min-w-0 md:max-w-md">
            <p className="text-gray-600 leading-relaxed mb-6">
              I lead product teams and build with emerging tech at the intersection of creativity and human potential. The best products don't just solve problems — they open doors.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-xl text-white shadow-md hover:opacity-95 transition-opacity"
                style={{ backgroundColor: "var(--accent-coral)" }}
              >
                View AI Experiments →
              </Link>
              <a
                href="mailto:mdehart1@gmail.com"
                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-xl border-2 transition-opacity hover:opacity-90"
                style={{ borderColor: "var(--accent-sky)", color: "var(--accent-sky)" }}
              >
                Collaborate with me
              </a>
            </div>
          </div>

          {/* Video – right on desktop; above text on mobile */}
          <div className="order-1 md:order-2 flex-1 aspect-video min-w-0 bg-gray-50">
            {introVideoUrl?.trim() ? (
              <iframe
                src={introVideoUrl.trim()}
                title="Intro from Mike"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-8 text-gray-400 text-sm font-medium">
                <span>Video coming soon</span>
                <span className="text-xs text-gray-400/80">Add VITE_INTRO_VIDEO_EMBED_URL in .env</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What I Care About */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--section-sky)" }}>
        <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10" style={{ color: "var(--accent-sky)" }}>
          What I Care About
        </h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Human potential</h3>
            <p className="text-gray-600 leading-relaxed">
              I'm endlessly curious about what people are capable of when given the right tools, support, and environment. My most meaningful work has always been about expanding what feels possible — for individuals, teams, and communities.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Technology that serves people</h3>
            <p className="text-gray-600 leading-relaxed">
              I'm not interested in technology for its own sake. I care about what it enables — the doors it opens, the burdens it lifts, the connections it creates. AI, in particular, feels like one of the most important tools we've ever had for amplifying human capability, and I want to be part of using it well.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Curiosity and possibility</h3>
            <p className="text-gray-600 leading-relaxed">
              The best moments in my career have happened when I stayed genuinely curious — about users, about problems, about what might be true even if it's not obvious yet. I try to bring that same openness to everything I do.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* My Work */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--section-coral)" }}>
        <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--accent-coral)" }}>
          My Work
        </h2>
        <p className="text-gray-600 leading-relaxed mb-10">
          Over the past 15+ years, I've led products and teams across media, education, AI, and consumer technology. A few things I'm proud of:
        </p>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Built new businesses</h3>
            <p className="text-gray-600 leading-relaxed">
              Led product for two venture-backed startups from early stage through growth, including one that was acquired.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Introduced AI across an enterprise product portfolio</h3>
            <p className="text-gray-600 leading-relaxed">
              Owned AI product strategy and roadmap at a major media company, shipping features used by millions of people across multiple product lines.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Turned massive data into usable products</h3>
            <p className="text-gray-600 leading-relaxed">
              Built data products that translated complex behavioral and content signals into intuitive tools for creators, editors, and business teams.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Scaled experiences used by millions</h3>
            <p className="text-gray-600 leading-relaxed">
              Led redesigns and platform expansions that grew engagement and reach across large consumer products.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* Outside of Work */}
      <section className="py-16 md:py-20 bg-[var(--section)]">
        <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Outside of Work
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">You'll usually find me:</p>
        <ul className="text-gray-600 space-y-2 mb-8 pl-4">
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
        <p className="text-gray-600 leading-relaxed italic">
          Because the best ideas rarely happen at a desk.
        </p>
        </div>
      </section>

      {/* Let's Build Something Interesting */}
      <section className="py-16 md:py-20 pb-28" style={{ backgroundColor: "var(--section-cta)" }}>
        <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--accent-coral)" }}>
          Let's Build Something Interesting
        </h2>
        <p className="text-gray-600 leading-relaxed mb-8">
          I'm always interested in conversations about hard product problems, AI applications that could actually change things, and opportunities to work with people who care deeply about what they're building. If any of that resonates, I'd love to connect.
        </p>
        <a
          href="mailto:mdehart1@gmail.com"
          className="inline-block px-8 py-4 text-lg font-semibold rounded-2xl text-white shadow-lg hover:opacity-95 transition-opacity"
          style={{ backgroundColor: "var(--accent-sky)" }}
        >
          Get in touch
        </a>
        </div>
      </section>
    </div>
  );
}
