import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { t } from "../utils/i18n";
import LandingHeader from "../components/Landing/LandingHeader";
import FeatureCard from "../components/Landing/FeatureCard";
import "../components/Landing/LandingPage.css";

const LandingPage = () => {
  const { language } = useLanguage();

  const features = [
    {
      title: t("landing.studentTitle", language),
      description: t("landing.studentDesc", language),
      icon: "🎓",
      link: "/login/student",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      title: t("landing.teacherTitle", language),
      description: t("landing.teacherDesc", language),
      icon: "👨‍🏫",
      link: "/login/teacher",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      title: t("landing.parentTitle", language),
      description: t("landing.parentDesc", language),
      icon: "👪",
      link: "/login/parent",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <LandingHeader />

      <main className="container mx-auto px-4 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            {t("landing.title", language)}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            {t("landing.subtitle", language)}
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
            {t("landing.description", language)}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Link
              to="/login/student"
              className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 hover:scale-105 transition-transform duration-200 w-full sm:w-auto"
            >
              {t("landing.getStarted", language)}
            </Link>
            <button className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto">
              {t("landing.learnMore", language)}
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 sm:mb-12 px-4">
            {language === "en"
              ? "Choose Your Portal"
              : "Choisissez Votre Portail"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-6 sm:p-8 mb-12 sm:mb-16 mx-4 sm:mx-0">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div className="p-4 sm:p-6">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                500+
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Active Students" : "Élèves Actifs"}
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                50+
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Engaged Teachers" : "Enseignants Engagés"}
              </div>
            </div>
            <div className="p-4 sm:p-6 xs:col-span-2 md:col-span-1">
              <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                1000+
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Happy Parents" : "Parents Satisfaits"}
              </div>
            </div>
          </div>
        </section>

        {/* Safety Section */}
        <section className="text-center px-4">
          <div className="inline-block bg-white rounded-full p-3 sm:p-4 mb-4 sm:mb-6">
            <span className="text-3xl sm:text-4xl">🛡️</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
            {language === "en"
              ? "Safe & Moderated Environment"
              : "Environnement Sûr et Modéré"}
          </h3>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            {language === "en"
              ? "All student posts are reviewed by teachers before publication, ensuring a positive and educational environment for everyone."
              : "Toutes les publications des élèves sont examinées par les enseignants avant publication, garantissant un environnement positif et éducatif pour tous."}
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 sm:py-8 mt-12 sm:mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-3 sm:mb-4 text-sm sm:text-base">
            {language === "en"
              ? "KidConnect Platform - Connecting the school community"
              : "Plateforme KidConnect - Connecter la communauté scolaire"}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">
            © 2024 KidConnect.{" "}
            {language === "en"
              ? "All rights reserved."
              : "Tous droits réservés."}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
