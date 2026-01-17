import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../utils/i18n";
import { NAVIGATION } from "../../utils/constants";

const StudentLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md border border-gray-200"
        aria-label="Toggle menu"
      >
        <span className="text-2xl">☰</span>
      </button>

      {/* Sidebar */}
      <div
        className={`
        fixed lg:fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col z-40
        transform transition-transform duration-300 ease-in-out
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }
      `}
      >
        {/* Mobile Close Button */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700"
          aria-label="Close menu"
        >
          ✕
        </button>

        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xl sm:text-2xl">
                {user?.avatar || "👨‍🎓"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-gray-900 text-sm sm:text-base truncate">
                {user?.name}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 truncate">
                {user?.class || "Student"}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 sm:space-y-2 overflow-y-auto">
          {NAVIGATION.STUDENT.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-colors duration-200 text-sm sm:text-base ${
                  isActive
                    ? "bg-blue-50 text-blue-700 border-l-4 border-blue-500"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <span className="text-lg sm:text-xl">{item.icon}</span>
              <span className="truncate">
                {t(`nav.${item.label.toLowerCase()}`, language)}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 space-y-3 sm:space-y-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="w-full flex items-center justify-between px-3 sm:px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm sm:text-base"
          >
            <span className="flex items-center space-x-2">
              <span>{language === "en" ? "🇫🇷" : "🇬🇧"}</span>
              <span className="hidden xs:inline">
                {language === "en" ? "Français" : "English"}
              </span>
            </span>
            <span className="text-xs sm:text-sm text-gray-500">
              {language === "en" ? "Switch" : "Changer"}
            </span>
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors duration-200 text-sm sm:text-base"
          >
            <span>🚪</span>
            <span>{t("common.logout", language)}</span>
          </button>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content - This should start right after the sidebar */}
      <div className="lg:pl-64 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div className="mb-2 sm:mb-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                {language === "en"
                  ? "Student Dashboard"
                  : "Tableau de bord Élève"}
              </h1>
              <p className="text-gray-600 text-xs sm:text-sm">
                {language === "en"
                  ? "Share, learn, and grow with your school community"
                  : "Partagez, apprenez et grandissez avec votre communauté scolaire"}
              </p>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="relative">
                <button
                  className="p-2 hover:bg-gray-100 rounded-full"
                  aria-label="Notifications"
                >
                  <span className="text-xl sm:text-2xl">🔔</span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content - This should take the full width */}
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
