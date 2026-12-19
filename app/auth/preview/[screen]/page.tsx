import { notFound } from "next/navigation";
import { AuthFlow } from "../../auth-flow";
import type { AuthPreview } from "../../auth-flow";

const screens = ["signup", "country", "country-selected", "phone-error", "password-error", "complete"] as const;
export function generateStaticParams() { return screens.map(screen => ({ screen })); }
export const dynamicParams = false;
export default async function AuthPreviewPage({ params }: { params: Promise<{ screen: string }> }) {
  const { screen } = await params;
  if (!screens.includes(screen as AuthPreview)) notFound();
  return <AuthFlow initial={screen as AuthPreview} />;
}
