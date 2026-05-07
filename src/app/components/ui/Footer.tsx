import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl space-y-12 px-6 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">ThinkBridge</p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              AI-driven learning for students and educators that need modern workflows, analytics, and collaboration.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Product</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/sign-up" className="hover:text-white">
                  Sign up
                </Link>
              </li>
              <li>
                <Link to="/sign-in" className="hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/student" className="hover:text-white">
                  Student dashboard
                </Link>
              </li>
              <li>
                <Link to="/lecturer" className="hover:text-white">
                  Lecturer dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Resources</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a href="#features" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#students" className="hover:text-white">
                  Student experience
                </a>
              </li>
              <li>
                <a href="#educators" className="hover:text-white">
                  Educator experience
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Legal</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Help center
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ThinkBridge. All rights reserved.</p>
          <div className="mt-4 flex flex-wrap gap-4 sm:mt-0">
            <a href="#" className="hover:text-white">
              Contact
            </a>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
