import { Link } from "react-router";
import { Button } from "./ui/button";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center px-6 py-12 sm:px-8 lg:px-12">
      <div className="max-w-md text-center space-y-8">
        {/* Error Code */}
        <div className="space-y-2">
          <div className="text-6xl sm:text-7xl font-bold text-slate-900">404</div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">Page not found</h1>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <p className="text-base text-slate-600">
            Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
          </p>
          <p className="text-sm text-slate-500">
            Return to the home page and try again.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Button asChild size="lg" className="sm:w-auto">
            <Link to="/" className="inline-flex items-center gap-2">
              <Home className="h-4 w-4" />
              Back to home
            </Link>
          </Button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Go to dashboard
          </Link>
        </div>

        {/* Support */}
        <div className="pt-6 border-t border-slate-200">
          <p className="text-sm text-slate-600">
            Need help?{' '}
            <a href="#contact" className="font-semibold text-slate-900 hover:text-slate-700">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
