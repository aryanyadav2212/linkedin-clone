import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/shared/EmptyState";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <div className="mx-auto max-w-lg py-10">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The route you requested doesn't exist in Meridian."
        action={
          <Link
            to="/"
            className="rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-white transition hover:bg-accent-hover"
          >
            Return to feed
          </Link>
        }
      />
    </div>
  );
}
