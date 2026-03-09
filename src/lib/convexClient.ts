import { ConvexReactClient } from "convex/react";

const convexUrl = (import.meta.env.VITE_CONVEX_URL as string | undefined) ?? "";

// ConvexReactClient throws "Provided address was not an absolute URL" when given "" or a relative path.
// Only create the client when we have a valid absolute URL (e.g. https://xxx.convex.cloud).
const isValidAbsoluteUrl =
  typeof convexUrl === "string" &&
  convexUrl.length > 0 &&
  (convexUrl.startsWith("http://") || convexUrl.startsWith("https://"));

export const convex: ConvexReactClient | null = isValidAbsoluteUrl
  ? new ConvexReactClient(convexUrl)
  : null;
