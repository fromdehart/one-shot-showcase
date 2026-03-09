interface ProjectCardProps {
  name: string;
  description: string;
  url: string;
  launchDate: string;
  thumbnailUrl: string | null;
  videoEmbedCode?: string;
  onWatchVideo: () => void;
}

export function ProjectCard({
  name,
  description,
  url,
  launchDate,
  thumbnailUrl,
  videoEmbedCode,
  onWatchVideo,
}: ProjectCardProps) {
  const formattedDate = new Date(launchDate + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-800 bg-gray-900 hover:border-gray-600 hover:-translate-y-0.5 transition-all shadow-lg hover:shadow-xl">
      {thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={name}
          className="aspect-video w-full object-cover bg-gray-800"
        />
      ) : (
        <div className="aspect-video w-full bg-gray-800" />
      )}
      <div className="p-5">
        <h3 className="font-bold text-white text-lg leading-snug">{name}</h3>
        <p className="text-gray-400 text-sm mt-1 line-clamp-3">{description}</p>
        <span className="text-xs text-gray-500 mt-2 block">{formattedDate}</span>
        <div className="flex gap-2 mt-4">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-semibold rounded-xl text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--accent-coral)" }}
          >
            View Project
          </a>
          {videoEmbedCode?.trim() && (
            <button
              type="button"
              onClick={onWatchVideo}
              className="px-4 py-2 text-sm font-semibold rounded-xl border hover:bg-gray-800 transition-colors"
              style={{ borderColor: "var(--accent-sky)", color: "var(--accent-sky)" }}
            >
              Watch Video
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
