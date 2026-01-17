import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import StudentLayout from "../components/StudentInterface/StudentLayout";
import Home from "../components/StudentInterface/Home/Home";
import Profile from "../components/StudentInterface/Profile/Profile";
import CreatePost from "../components/StudentInterface/CreatePost/CreatePost";
import Calendar from "../components/StudentInterface/Calendar/Calendar";
import Notifications from "../components/StudentInterface/Notifications/Notifications";

const StudentDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "student") {
    return <Navigate to="/login/student" replace />;
  }

  return (
    <StudentLayout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="create" element={<CreatePost />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="notifications" element={<Notifications />} />
      </Routes>
    </StudentLayout>
  );
};

export default StudentDashboard;
