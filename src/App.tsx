import { ConvexProvider } from "convex/react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { convex } from "./lib/convexClient";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import Resume from "./pages/Resume";

function EnvErrorScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        fontFamily: "system-ui, sans-serif",
        background: "#faf9f8",
        color: "#1a1a1a",
      }}
    >
      <div style={{ maxWidth: "32rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>
          Missing Convex URL
        </h1>
        <p style={{ marginBottom: "1rem", opacity: 0.9 }}>
          <code style={{ background: "#e5e7eb", padding: "0.2em 0.4em", borderRadius: 4 }}>
            VITE_CONVEX_URL
          </code>{" "}
          is not set. The app needs your Convex deployment URL to run.
        </p>
        <p style={{ fontSize: "0.875rem", opacity: 0.8, marginBottom: "1rem" }}>
          <strong>Local:</strong> Add it to <code>.env</code> (see <code>.env.example</code>).
          Get the URL from the Convex dashboard or run <code>npx convex dev</code>.
        </p>
        <p style={{ fontSize: "0.875rem", opacity: 0.8 }}>
          <strong>Vercel:</strong> In your project → Settings → Environment Variables, add{" "}
          <code>VITE_CONVEX_URL</code> with your Convex URL (e.g.{" "}
          <code>https://your-deployment.convex.cloud</code>) for Production and Preview, then
          redeploy.
        </p>
      </div>
    </div>
  );
}

const App = () => {
  if (convex == null) {
    return <EnvErrorScreen />;
  }

  return (
    <ConvexProvider client={convex}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </BrowserRouter>
    </ConvexProvider>
  );
};

export default App;
