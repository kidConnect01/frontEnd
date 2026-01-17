import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { PostProvider } from "./context/PostContext";
import { LanguageProvider } from "./context/LanguageContext";
import LandingPage from "./pages/LandingPage";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import StudentLogin from "./components/Auth/StudentLogin/StudentLogin";
import TeacherLogin from "./components/Auth/TeacherLogin/TeacherLogin";
import ParentLogin from "./components/Auth/ParentLogin/ParentLogin";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <PostProvider>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login/student" element={<StudentLogin />} />
              <Route path="/login/teacher" element={<TeacherLogin />} />
              <Route path="/login/parent" element={<ParentLogin />} />
              <Route path="/student/*" element={<StudentDashboard />} />
              <Route path="/teacher/*" element={<TeacherDashboard />} />
              <Route path="/parent/*" element={<ParentDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "#363636",
                  color: "#fff",
                },
              }}
            />
          </div>
        </PostProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
