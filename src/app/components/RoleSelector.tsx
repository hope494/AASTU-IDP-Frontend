import { Link } from "react-router";
import { Button } from "./ui/button";
import { Footer } from "./ui/Footer";
import { BookOpen, GraduationCap, ShieldCheck, Sparkles, BarChart3 } from "lucide-react";

export function RoleSelector() {
  const scrollToSection = (id: string) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <Link to="/" className="text-lg font-semibold tracking-tight text-slate-900">
            ThinkBridge
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("students")}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Students
            </button>
            <button
              onClick={() => scrollToSection("educators")}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Educators
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/sign-in" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Sign in
            </Link>
            <Button asChild size="sm">
              <Link to="/sign-up">Sign up</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700 ring-1 ring-emerald-200">
              AI learning for modern classrooms
            </div>
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                ThinkBridge makes education smarter for students and educators.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Build meaningful learning journeys with personalized guidance, streamlined content management, and transparent progress tracking.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link to="/sign-up">Get started</Link>
              </Button>
              <Link
                to="/sign-in"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-xl sm:p-8">
            <div className="flex items-center gap-3 text-slate-900">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <p className="text-sm font-semibold">Secure, compliant, and scalable.</p>
            </div>
            <div className="grid gap-4">
              <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-3 text-slate-900">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  <h2 className="text-sm font-semibold">AI-Powered Guidance</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Deliver personalized learning recommendations and real-time support for every student.
                </p>
              </article>
              <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-3 text-slate-900">
                  <BarChart3 className="h-5 w-5 text-cyan-500" />
                  <h2 className="text-sm font-semibold">Actionable Analytics</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Track engagement, evaluate progress, and make data-backed decisions at a glance.
                </p>
              </article>
              <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="flex items-center gap-3 text-slate-900">
                  <GraduationCap className="h-5 w-5 text-violet-500" />
                  <h2 className="text-sm font-semibold">Focused Learning Paths</h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Structure lessons, exams, and discussions around goals that matter to students and instructors.
                </p>
              </article>
            </div>
          </div>
        </div>

        <section id="features" className="mt-20 scroll-mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div id="students" className="scroll-mt-20 rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
              <GraduationCap className="h-7 w-7" />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900">Student hub</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Personalize study plans, join discussions, and review your progress with confidence.
            </p>
          </div>
          <div id="educators" className="scroll-mt-20 rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
              <BookOpen className="h-7 w-7" />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900">Educator tools</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Share resources, assess performance, and keep every classroom conversation on track.
            </p>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900">Smart engagement</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Keep your classroom moving with intelligent recommendations and interactive content.
            </p>
          </div>
        </section>
      </section>
      <Footer />
    </main>
  );
}
