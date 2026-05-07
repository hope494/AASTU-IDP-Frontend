import { createBrowserRouter } from "react-router";
import { StudentLayout } from "./components/layouts/StudentLayout";
import { LecturerLayout } from "./components/layouts/LecturerLayout";
import { StudentDashboard } from "./components/student/StudentDashboard";
import { AITutor } from "./components/student/AITutor";
import { InteractiveLearning } from "./components/student/InteractiveLearning";
import { ExamSimulation } from "./components/student/ExamSimulation";
import { StudentAnalytics } from "./components/student/StudentAnalytics";
import { Discussion } from "./components/student/Discussion";
import { LecturerDashboard } from "./components/lecturer/LecturerDashboard";
import { ContentUpload } from "./components/lecturer/ContentUpload";
import { LecturerAnalytics } from "./components/lecturer/LecturerAnalytics";
import { Communication } from "./components/lecturer/Communication";
import { RoleSelector } from "./components/RoleSelector";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RoleSelector,
  },
  {
    path: "/student",
    Component: StudentLayout,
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
    children: [
      { index: true, Component: LecturerDashboard },
      { path: "upload", Component: ContentUpload },
      { path: "analytics", Component: LecturerAnalytics },
      { path: "communication", Component: Communication },
    ],
  },
]);
