import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

export const metadata = {
  title: "Page Not Found",
  description: `The page you're looking for doesn't exist. Explore ${SITE_NAME} for the latest electric bike reviews and buying guides.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-bold text-foreground mb-2">
        Page not found
      </h1>
      <p className="text-muted mb-6 max-w-md">
        This page doesn&apos;t exist or may have moved. Head back to the home
        page for the latest e-bike reviews and guides.
      </p>
      <Link
        href="/"
        className="btn-primary btn-base inline-flex items-center justify-center"
      >
        Go to home
      </Link>
    </div>
  );
}
