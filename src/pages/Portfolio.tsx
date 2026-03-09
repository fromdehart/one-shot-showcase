import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Navbar from "@/components/ui/navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { VideoModal } from "@/components/VideoModal";

export default function Portfolio() {
  const projects = useQuery(api.projects.list);
  const [modalProject, setModalProject] = useState<{ embedCode: string; name: string } | null>(null);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Experiments &amp; One-Shots
        </h1>
        <p className="text-gray-400 text-lg mt-3">Things I've built — one shot at a time.</p>

        {projects === undefined ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-gray-800 animate-pulse aspect-video" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="flex items-center justify-center mt-20">
            <p className="text-gray-500 text-lg">No projects yet — check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                name={project.name}
                description={project.description}
                url={project.url}
                launchDate={project.launchDate}
                thumbnailUrl={project.thumbnailUrl}
                videoEmbedCode={project.videoEmbedCode}
                onWatchVideo={() => {
                  const trimmed = project.videoEmbedCode?.trim();
                  if (trimmed) {
                    setModalProject({ embedCode: trimmed, name: project.name });
                  }
                }}
              />
            ))}
          </div>
        )}
      </main>

      {modalProject && (
        <VideoModal
          projectName={modalProject.name}
          embedCode={modalProject.embedCode}
          onClose={() => setModalProject(null)}
        />
      )}
    </div>
  );
}
