import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const Overview = () => {
  const { pendingPosts, publishedPosts } = usePosts();
  const { language } = useLanguage();

  const stats = [
    {
      title: language === "en" ? "Pending Posts" : "Publications en attente",
      value: pendingPosts.length,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      icon: "⏳",
      change: "+2",
    },
    {
      title: language === "en" ? "Published Posts" : "Publications publiées",
      value: publishedPosts.length,
      color: "text-green-600",
      bgColor: "bg-green-100",
      icon: "✅",
      change: "+5",
    },
    {
      title: language === "en" ? "Active Students" : "Élèves actifs",
      value: 28,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      icon: "👨‍🎓",
      change: "+3",
    },
    {
      title: language === "en" ? "Avg. Engagement" : "Engagement moyen",
      value: "87%",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      icon: "📈",
      change: "+2%",
    },
  ];

  const recentActivity = [
    {
      user: "John Doe",
      action:
        language === "en" ? "submitted a post" : "a soumis une publication",
      time: "10 min ago",
      icon: "📝",
    },
    {
      user: "Jane Smith",
      action: language === "en" ? "liked a post" : "a aimé une publication",
      time: "25 min ago",
      icon: "❤️",
    },
    {
      user: "Mike Wilson",
      action:
        language === "en"
          ? "commented on a post"
          : "a commenté une publication",
      time: "1 hour ago",
      icon: "💬",
    },
    {
      user: "Sarah Chen",
      action:
        language === "en" ? "submitted a post" : "a soumis une publication",
      time: "2 hours ago",
      icon: "📝",
    },
    {
      user: "Emma Davis",
      action: language === "en" ? "joined the class" : "a rejoint la classe",
      time: "3 hours ago",
      icon: "👋",
    },
  ];

  return (
    <div className="w-full">
      {/* Welcome Section */}
      <div className="mb-6 sm:mb-8">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            {language === "en"
              ? "Welcome Back, Teacher!"
              : "Bon retour, Enseignant !"}
          </h2>
          <p className="text-green-100 text-sm sm:text-base">
            {language === "en"
              ? "You have {pendingPosts.length} posts waiting for review. Check the moderation panel to approve or edit student submissions."
              : `Vous avez ${pendingPosts.length} publications en attente de révision. Vérifiez le panneau de modération pour approuver ou modifier les soumissions des élèves.`}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
            <div
              className={`text-2xl sm:text-3xl font-bold ${stat.color} mb-2`}
            >
              {stat.value}
            </div>
            <div className="text-sm sm:text-base text-gray-600">
              {stat.title}
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">
              {language === "en" ? "Recent Activity" : "Activité récente"}
            </h3>
            <button className="text-sm text-green-600 hover:text-green-800 font-medium">
              {language === "en" ? "View All" : "Tout voir"}
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">{activity.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    <span className="font-semibold">{activity.user}</span>{" "}
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
            {language === "en" ? "Quick Actions" : "Actions rapides"}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-4 bg-green-50 border-2 border-green-200 rounded-xl hover:bg-green-100 hover:border-green-300 transition-colors duration-200">
              <span className="text-3xl mb-2">✅</span>
              <span className="font-medium text-green-700 text-sm text-center">
                {language === "en"
                  ? "Moderate Posts"
                  : "Modérer les publications"}
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 hover:border-blue-300 transition-colors duration-200">
              <span className="text-3xl mb-2">📢</span>
              <span className="font-medium text-blue-700 text-sm text-center">
                {language === "en"
                  ? "Create Announcement"
                  : "Créer une annonce"}
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 hover:border-purple-300 transition-colors duration-200">
              <span className="text-3xl mb-2">📝</span>
              <span className="font-medium text-purple-700 text-sm text-center">
                {language === "en" ? "Create Assignment" : "Créer un devoir"}
              </span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl hover:bg-yellow-100 hover:border-yellow-300 transition-colors duration-200">
              <span className="text-3xl mb-2">📊</span>
              <span className="font-medium text-yellow-700 text-sm text-center">
                {language === "en" ? "View Analytics" : "Voir les analyses"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pending Posts Preview */}
      {pendingPosts.length > 0 && (
        <div className="mt-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                    {language === "en"
                      ? "Posts Needing Review"
                      : "Publications nécessitant une révision"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {language === "en"
                      ? `${pendingPosts.length} posts waiting for your approval`
                      : `${pendingPosts.length} publications en attente de votre approbation`}
                  </p>
                </div>
                <button className="text-sm text-green-600 hover:text-green-800 font-medium">
                  {language === "en" ? "Review All" : "Tout examiner"}
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {pendingPosts.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm">
                            {post.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">
                            {post.author}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {new Date(post.createdAt).toLocaleDateString(
                              language === "en" ? "en-US" : "fr-FR"
                            )}
                          </p>
                        </div>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-1">
                        {post.title}
                      </h4>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {post.content}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium ml-4">
                      {language === "en" ? "Pending" : "En attente"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Overview;
