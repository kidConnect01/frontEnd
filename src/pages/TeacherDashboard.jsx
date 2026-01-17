import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import TeacherLayout from "../components/TeacherDashboard/TeacherLayout";
import Overview from "../components/TeacherDashboard/Overview/Overview";
import ContentModeration from "../components/TeacherDashboard/ContentModeration/ContentModeration";
import ClassManagement from "../components/TeacherDashboard/ClassManagement/ClassManagement";
import Announcements from "../components/TeacherDashboard/Announcements/Announcements";
import Assignments from "../components/TeacherDashboard/Assignments/Assignments";
import Analytics from "../components/TeacherDashboard/Analytics/Analytics";
import CalendarManagement from "../components/TeacherDashboard/CalendarManagement/CalendarManagement";

const TeacherDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "teacher") {
    return <Navigate to="/login/teacher" replace />;
  }

  return (
    <TeacherLayout>
      <Routes>
        <Route index element={<Overview />} />
        <Route path="moderation" element={<ContentModeration />} />
        <Route path="classes" element={<ClassManagement />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="calendar" element={<CalendarManagement />} />
      </Routes>
    </TeacherLayout>
  );
};

export default TeacherDashboard;
