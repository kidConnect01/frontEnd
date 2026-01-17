import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import toast from "react-hot-toast";
import "./StudentLogin.css";

const StudentLogin = () => {
  const [formData, setFormData] = useState({
    studentId: "",
    password: "",
    classCode: "",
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

      if (formData.studentId && formData.password) {
        login({
          id: formData.studentId,
          name: "John Student",
          role: "student",
          class: "Grade 5A",
          avatar: "👨‍🎓",
        });

        toast.success(
          language === "en" ? "Login successful!" : "Connexion réussie!"
        );
        navigate("/student");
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 sm:mb-8 text-sm sm:text-base"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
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

        {/* Login Card */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <span className="text-3xl sm:text-4xl">👨‍🎓</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {t("auth.studentLogin", language)}
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              {language === "en"
                ? "Enter your student credentials"
                : "Entrez vos identifiants élèves"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("auth.studentId", language)}
              </label>
              <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                className="input-field text-sm sm:text-base"
                placeholder={language === "en" ? "e.g., S12345" : "ex: S12345"}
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
                className="input-field text-sm sm:text-base"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("auth.classCode", language)}
              </label>
              <input
                type="text"
                name="classCode"
                value={formData.classCode}
                onChange={handleChange}
                className="input-field text-sm sm:text-base"
                placeholder={
                  language === "en" ? "e.g., 5A-MATH" : "ex: 5A-MATH"
                }
                required
              />
            </div>

            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between space-y-3 xs:space-y-0">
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
                className="text-sm text-primary-600 hover:text-primary-800 self-start xs:self-center"
              >
                {t("auth.forgotPassword", language)}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading
                ? t("common.loading", language)
                : t("common.login", language)}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600 text-xs sm:text-sm">
              {t("auth.noAccount", language)}
              <span className="text-primary-600 ml-1">
                {t("auth.contactAdmin", language)}
              </span>
            </p>
          </div>
        </div>

        {/* Demo Info */}
        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-xs text-gray-500">
            {language === "en"
              ? "Demo: Use any credentials to login"
              : "Démo : Utilisez n'importe quelles informations pour vous connecter"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
