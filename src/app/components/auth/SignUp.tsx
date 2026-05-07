import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Footer } from "../ui/Footer";
import { GraduationCap, BookOpen } from "lucide-react";

type UserRole = "student" | "educator" | null;

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Navigate to appropriate dashboard based on role
    if (selectedRole === "student") {
      navigate("/student");
    } else if (selectedRole === "educator") {
      navigate("/lecturer");
    }
  };

  // Role Selection Step
  if (!selectedRole) {
    return (
      <main className="min-h-screen bg-white text-slate-900 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="w-full max-w-2xl space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">Join ThinkBridge</h1>
              <p className="text-base text-slate-600">Choose your role to get started</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Student Role Card */}
              <button
                onClick={() => setSelectedRole("student")}
                className="group rounded-2xl border-2 border-slate-200 bg-white p-8 text-left transition hover:border-blue-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg group-hover:shadow-xl transition">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">Student</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Get personalized learning paths, AI tutoring, and track progress.
                </p>
              </button>

              {/* Educator Role Card */}
              <button
                onClick={() => setSelectedRole("educator")}
                className="group rounded-2xl border-2 border-slate-200 bg-white p-8 text-left transition hover:border-emerald-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg group-hover:shadow-xl transition">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">Educator</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Create courses, manage content, and analyze student performance.
                </p>
              </button>
            </div>

            <p className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/sign-in" className="font-semibold text-slate-900 hover:text-slate-700">
                Sign in
              </Link>
            </p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // Sign Up Form Step
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <div className="mb-8 space-y-2 text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              {selectedRole === "student" ? "Student" : "Educator"}
            </div>
            <h1 className="text-2xl font-semibold text-slate-900">Create account</h1>
            <p className="text-sm text-slate-600">Start your journey today</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="name" className="block text-sm font-medium">Full name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Jane Doe"
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="block text-sm font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="block text-sm font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Create a password"
                className="w-full"
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Sign up
            </Button>
          </form>

          <button
            onClick={() => setSelectedRole(null)}
            className="mt-6 w-full text-center text-sm text-slate-600 hover:text-slate-900 font-medium"
          >
            Change role
          </button>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already registered?{' '}
            <Link to="/sign-in" className="font-semibold text-slate-900 hover:text-slate-700">
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
