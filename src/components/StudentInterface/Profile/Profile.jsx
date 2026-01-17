import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const Profile = () => {
  const { user } = useAuth();
  const { getPostsByAuthor } = usePosts();
  const { language } = useLanguage();

  const [activeTab, setActiveTab] = useState("published");

  const userPosts = getPostsByAuthor(100);
  const userPublishedPosts = userPosts.filter(
    (post) => post.status === "published"
  );
  const userPendingPosts = userPosts.filter(
    (post) => post.status === "pending"
  );
  const userRejectedPosts = userPosts.filter(
    (post) => post.status === "rejected"
  );

  const tabs = [
    {
      id: "published",
      label: language === "en" ? "Published" : "Publiées",
      count: userPublishedPosts.length,
    },
    {
      id: "pending",
      label: language === "en" ? "Pending" : "En attente",
      count: userPendingPosts.length,
    },
    {
      id: "rejected",
      label: language === "en" ? "Rejected" : "Rejetées",
      count: userRejectedPosts.length,
    },
  ];

  const getCurrentPosts = () => {
    switch (activeTab) {
      case "published":
        return userPublishedPosts;
      case "pending":
        return userPendingPosts;
      case "rejected":
        return userRejectedPosts;
      default:
        return userPublishedPosts;
    }
  };

  const stats = [
    {
      label: language === "en" ? "Total Posts" : "Total Publications",
      value: userPosts.length,
    },
    {
      label: language === "en" ? "Total Likes" : "Total J'aime",
      value: userPosts.reduce((sum, post) => sum + post.likes, 0),
    },
    {
      label: language === "en" ? "Total Comments" : "Total Commentaires",
      value: userPosts.reduce((sum, post) => sum + post.comments, 0),
    },
    {
      label: language === "en" ? "Approval Rate" : "Taux d'approbation",
      value:
        userPublishedPosts.length > 0
          ? `${Math.round(
              (userPublishedPosts.length / userPosts.length) * 100
            )}%`
          : "0%",
    },
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(
      language === "en" ? "en-US" : "fr-FR",
      {
        month: "short",
        day: "numeric",
      }
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-white mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30 flex-shrink-0">
            <span className="text-4xl sm:text-5xl md:text-6xl">
              {user?.avatar || "👨‍🎓"}
            </span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">
              {user?.name}
            </h1>
            <p className="text-blue-100 text-base sm:text-lg mb-3 sm:mb-4">
              {user?.class || "Grade 5A"}
            </p>
            <p className="text-blue-200 text-sm sm:text-base">
              {language === "en"
                ? "Active member of the KidConnect community"
                : "Membre actif de la communauté KidConnect"}
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6 justify-center md:justify-start">
              <button className="bg-white text-blue-600 px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200 text-sm sm:text-base">
                {language === "en" ? "Edit Profile" : "Modifier le profil"}
              </button>
              <button className="bg-white/20 border border-white/30 px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors duration-200 text-sm sm:text-base">
                {language === "en" ? "Settings" : "Paramètres"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 shadow-sm border border-gray-200"
          >
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-4 sm:mb-6 overflow-hidden">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-center font-medium transition-colors duration-200 text-xs sm:text-sm ${
                activeTab === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                <span className="truncate">{tab.label}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <div>
        {getCurrentPosts().length === 0 ? (
          <div className="text-center py-8 sm:py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">
              {activeTab === "published" && "📝"}
              {activeTab === "pending" && "⏳"}
              {activeTab === "rejected" && "❌"}
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              {activeTab === "published" &&
                (language === "en"
                  ? "No published posts yet"
                  : "Aucune publication publiée pour le moment")}
              {activeTab === "pending" &&
                (language === "en"
                  ? "No pending posts"
                  : "Aucune publication en attente")}
              {activeTab === "rejected" &&
                (language === "en"
                  ? "No rejected posts"
                  : "Aucune publication rejetée")}
            </h4>
            <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto px-4">
              {activeTab === "published" &&
                (language === "en"
                  ? "Your published posts will appear here. Start sharing with your class!"
                  : "Vos publications publiées apparaîtront ici. Commencez à partager avec votre classe !")}
              {activeTab === "pending" &&
                (language === "en"
                  ? "Posts waiting for teacher approval will appear here"
                  : "Les publications en attente d'approbation par l'enseignant apparaîtront ici")}
              {activeTab === "rejected" &&
                (language === "en"
                  ? "If any posts are rejected by teachers, they will appear here with reasons"
                  : "Si des publications sont rejetées par les enseignants, elles apparaîtront ici avec les raisons")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {getCurrentPosts().map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6"
              >
                <div className="mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {post.content}
                  </p>
                </div>
                <div className="flex flex-col xs:flex-row xs:items-center justify-between text-xs sm:text-sm text-gray-500 gap-2 xs:gap-0">
                  <span>{formatDate(post.createdAt)}</span>
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <span className="flex items-center">
                      <span className="mr-1">❤️</span>
                      {post.likes}
                    </span>
                    <span className="flex items-center">
                      <span className="mr-1">💬</span>
                      {post.comments}
                    </span>
                  </div>
                </div>
                {post.rejectionReason && (
                  <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-xs sm:text-sm text-red-700 font-medium">
                      {language === "en"
                        ? "Reason for rejection:"
                        : "Raison du rejet :"}
                    </p>
                    <p className="text-xs sm:text-sm text-red-600 mt-1">
                      {post.rejectionReason}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Classmates Section */}
      <div className="mt-8 sm:mt-12">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
          {language === "en" ? "Classmates" : "Camarades de classe"}
        </h3>
        <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 sm:gap-4">
          {["👨‍🎓", "👩‍🎓", "👨‍🎓", "👩‍🎓", "👨‍🎓", "👩‍🎓"].map((avatar, index) => (
            <div
              key={index}
              className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-sm border border-gray-200 text-center hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <span className="text-xl sm:text-2xl">{avatar}</span>
              </div>
              <h4 className="font-medium text-gray-900 text-xs sm:text-sm truncate">
                {language === "en"
                  ? `Student ${index + 1}`
                  : `Élève ${index + 1}`}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {index % 2 === 0
                  ? language === "en"
                    ? "25 posts"
                    : "25 publications"
                  : language === "en"
                  ? "12 posts"
                  : "12 publications"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
