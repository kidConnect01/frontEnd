import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import toast from "react-hot-toast";

const TeacherLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (formData.email && formData.password) {
        login({
          id: "T001",
          name: "Ms. Johnson",
          role: "teacher",
          email: formData.email,
          subjects: ["Math", "Science"],
          avatar: "👩‍🏫",
        });

        toast.success(
          language === "en"
            ? "Welcome back, Teacher!"
            : "Bienvenue, Enseignant!"
        );
        navigate("/teacher");
      } else {
        toast.error(
          language === "en"
            ? "Please fill all fields"
            : "Veuillez remplir tous les champs"
        );
      }
    } catch (error) {
      toast.error(language === "en" ? "Login failed" : "Échec de la connexion");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-md w-full">
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          {t("common.back", language)}
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">👩‍🏫</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              {t("auth.teacherLogin", language)}
            </h2>
            <p className="text-gray-600 mt-2">
              {language === "en"
                ? "Access your teacher dashboard"
                : "Accédez à votre tableau de bord enseignant"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("common.email", language)}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="teacher@school.edu"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("common.password", language)}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 rounded border-gray-300"
                />
                <label className="ml-2 text-sm text-gray-600">
                  {t("auth.rememberMe", language)}
                </label>
              </div>
              <button
                type="button"
                className="text-sm text-primary-600 hover:text-primary-800"
              >
                {t("auth.forgotPassword", language)}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-medium transition-colors duration-200 disabled:opacity-50"
            >
              {isLoading
                ? t("common.loading", language)
                : t("common.login", language)}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600 text-sm">
              {language === "en"
                ? "Need help? Contact school administration"
                : "Besoin d'aide ? Contactez l'administration scolaire"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherLogin;
