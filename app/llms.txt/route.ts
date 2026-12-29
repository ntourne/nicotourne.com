import { markdownResponse, siteMarkdown } from "@/lib/markdown";

export function GET() {
  return markdownResponse(siteMarkdown());
}
