import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import { NotFound } from "./components/NotFound";

const RoleSelector = lazy(() => import("./components/RoleSelector").then((m) => ({ default: m.RoleSelector })));
const SignIn = lazy(() => import("./components/auth/SignIn").then((m) => ({ default: m.SignIn })));
const SignUp = lazy(() => import("./components/auth/SignUp").then((m) => ({ default: m.SignUp })));
const StudentLayout = lazy(() => import("./components/layouts/StudentLayout").then((m) => ({ default: m.StudentLayout })));
const LecturerLayout = lazy(() => import("./components/layouts/LecturerLayout").then((m) => ({ default: m.LecturerLayout })));
const StudentDashboard = lazy(() => import("./components/student/StudentDashboard").then((m) => ({ default: m.StudentDashboard })));
const AITutor = lazy(() => import("./components/student/AITutor").then((m) => ({ default: m.AITutor })));
const InteractiveLearning = lazy(() => import("./components/student/InteractiveLearning").then((m) => ({ default: m.InteractiveLearning })));
const ExamSimulation = lazy(() => import("./components/student/ExamSimulation").then((m) => ({ default: m.ExamSimulation })));
const StudentAnalytics = lazy(() => import("./components/student/StudentAnalytics").then((m) => ({ default: m.StudentAnalytics })));
const Discussion = lazy(() => import("./components/student/Discussion").then((m) => ({ default: m.Discussion })));
const LecturerDashboard = lazy(() => import("./components/lecturer/LecturerDashboard").then((m) => ({ default: m.LecturerDashboard })));
const ContentUpload = lazy(() => import("./components/lecturer/ContentUpload").then((m) => ({ default: m.ContentUpload })));
const LecturerAnalytics = lazy(() => import("./components/lecturer/LecturerAnalytics").then((m) => ({ default: m.LecturerAnalytics })));
const Communication = lazy(() => import("./components/lecturer/Communication").then((m) => ({ default: m.Communication })));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RoleSelector,
    errorElement: <NotFound />,
  },
  {
    path: "/sign-in",
    Component: SignIn,
    errorElement: <NotFound />,
  },
  {
    path: "/sign-up",
    Component: SignUp,
    errorElement: <NotFound />,
  },
  {
    path: "/student",
    Component: StudentLayout,
    errorElement: <NotFound />,
    children: [
      { index: true, Component: StudentDashboard },
      { path: "tutor", Component: AITutor },
      { path: "learn", Component: InteractiveLearning },
      { path: "exam", Component: ExamSimulation },
      { path: "analytics", Component: StudentAnalytics },
      { path: "discussion", Component: Discussion },
    ],
  },
  {
    path: "/lecturer",
    Component: LecturerLayout,
    errorElement: <NotFound />,
    children: [
      { index: true, Component: LecturerDashboard },
      { path: "upload", Component: ContentUpload },
      { path: "analytics", Component: LecturerAnalytics },
      { path: "communication", Component: Communication },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
