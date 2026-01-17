import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../utils/i18n";

const LandingHeader = () => {
  const { language, toggleLanguage, isEnglish } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">KC</span>
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                KidConnect
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                {t("landing.subtitle", language)}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors duration-200 text-sm sm:text-base"
              aria-label={isEnglish ? "Switch to French" : "Switch to English"}
            >
              <span className="text-lg">{isEnglish ? "🇫🇷" : "🇬🇧"}</span>
              <span className="font-medium hidden xs:inline">
                {isEnglish ? "FR" : "EN"}
              </span>
            </button>

            {/* Login Button */}
            <button className="btn-primary text-sm sm:text-base px-4 py-2">
              {t("common.login", language)}
            </button>
          </div>
        </div>

        {/* Mobile subtitle */}
        <p className="text-xs text-gray-500 text-center sm:hidden mt-2">
          {t("landing.subtitle", language)}
        </p>
      </div>
    </header>
  );
};

export default LandingHeader;
