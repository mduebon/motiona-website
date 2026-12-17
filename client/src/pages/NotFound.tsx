import { AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useHttpStatus } from "@/lib/http-status";
import SeitenRahmen from "@/components/SeitenRahmen";

export default function NotFound() {
  useHttpStatus(404);

  return (
    <SeitenRahmen>
      <div className="container flex justify-center py-16 md:py-24">
        <div className="w-full max-w-lg rounded-xl border border-border bg-card p-8 text-center">
          <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <AlertCircle className="h-6 w-6" />
          </span>

          <h1 className="mb-2 text-5xl">404</h1>

          <h2 className="mb-4 font-body text-xl font-semibold">
            Page Not Found
          </h2>

          <p className="mb-8 leading-relaxed text-muted-foreground">
            Sorry, the page you are looking for doesn't exist.
            <br />
            It may have been moved or deleted.
          </p>

          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            Go Home
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SeitenRahmen>
  );
}
