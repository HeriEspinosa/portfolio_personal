import { buildMetadata, RootHtml } from "@/app/root-html";

export { viewport } from "@/app/root-html";
export const metadata = buildMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>;
}
