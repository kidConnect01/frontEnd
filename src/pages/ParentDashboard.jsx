import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ParentLayout from "../components/ParentPortal/ParentLayout";
import FeedView from "../components/ParentPortal/FeedView/FeedView";
import Announcements from "../components/ParentPortal/Announcements/Announcements";
import Assignments from "../components/ParentPortal/Assignments/Assignments";
import Calendar from "../components/ParentPortal/Calendar/Calendar";
import TeacherMessages from "../components/ParentPortal/TeacherMessages/TeacherMessages";

const ParentDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "parent") {
    return <Navigate to="/login/parent" replace />;
  }

  return (
    <ParentLayout>
      <Routes>
        <Route index element={<FeedView />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="messages" element={<TeacherMessages />} />
      </Routes>
    </ParentLayout>
  );
};

export default ParentDashboard;
