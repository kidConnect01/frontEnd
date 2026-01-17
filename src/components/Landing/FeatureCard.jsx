import { Link } from "react-router-dom";

const FeatureCard = ({ feature, index }) => {
  return (
    <Link
      to={feature.link}
      className={`${feature.bgColor} border-2 ${feature.borderColor} rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-slide-up`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="text-center">
        <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">{feature.icon}</div>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
          {feature.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
          {feature.description}
        </p>
        <div className="inline-flex items-center text-primary-600 font-medium text-sm sm:text-base">
          <span>Get Started</span>
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default FeatureCard;
