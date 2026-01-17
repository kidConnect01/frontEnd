import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const FeedView = () => {
  const { publishedPosts } = usePosts();
  const { language } = useLanguage();

  const children = [
    {
      name: "John Smith",
      grade: "Grade 5A",
      teacher: "Ms. Johnson",
      avatar: "👨‍🎓",
    },
    {
      name: "Jane Smith",
      grade: "Grade 4B",
      teacher: "Mr. Brown",
      avatar: "👩‍🎓",
    },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "en" ? "en-US" : "fr-FR", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="w-full">
      {/* Welcome Section */}
      <div className="mb-6 sm:mb-8">
        <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            {language === "en"
              ? "Welcome to Parent Portal!"
              : "Bienvenue sur le Portail Parent !"}
          </h2>
          <p className="text-purple-100 text-sm sm:text-base">
            {language === "en"
              ? "Stay updated with your children's school activities, achievements, and important announcements."
              : "Restez informé des activités scolaires, des réalisations et des annonces importantes de vos enfants."}
          </p>
        </div>
      </div>

      {/* Children Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {children.map((child, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-3xl">{child.avatar}</span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  {child.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {child.grade} • {language === "en" ? "Teacher" : "Enseignant"}
                  : {child.teacher}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-600">5</div>
                <div className="text-xs text-gray-600">
                  {language === "en" ? "Posts" : "Publications"}
                </div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-600">A-</div>
                <div className="text-xs text-gray-600">
                  {language === "en" ? "Avg. Grade" : "Moyenne"}
                </div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-xl font-bold text-yellow-600">12</div>
                <div className="text-xs text-gray-600">
                  {language === "en" ? "Likes" : "J'aime"}
                </div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">95%</div>
                <div className="text-xs text-gray-600">
                  {language === "en" ? "Attendance" : "Présence"}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 sm:mb-8 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                {language === "en"
                  ? "Recent School Posts"
                  : "Publications scolaires récentes"}
              </h3>
              <p className="text-sm text-gray-600">
                {language === "en"
                  ? "Approved posts from your children's classmates"
                  : "Publications approuvées des camarades de classe de vos enfants"}
              </p>
            </div>
            <button className="text-sm text-purple-600 hover:text-purple-800 font-medium">
              {language === "en" ? "View All" : "Tout voir"}
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {publishedPosts.slice(0, 5).map((post) => (
            <div
              key={post.id}
              className="p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">{post.author.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {post.author}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {formatDate(post.createdAt)}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      ✅ {language === "en" ? "Approved" : "Approuvé"}
                    </span>
                  </div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    {post.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {post.content}
                  </p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                    <span className="flex items-center">
                      <span className="mr-1">❤️</span>
                      {post.likes} {language === "en" ? "likes" : "j'aime"}
                    </span>
                    <span className="flex items-center">
                      <span className="mr-1">💬</span>
                      {post.comments}{" "}
                      {language === "en" ? "comments" : "commentaires"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📅</span>
            </div>
            <div>
              <h4 className="font-bold text-gray-900">
                {language === "en" ? "Upcoming Events" : "Événements à venir"}
              </h4>
              <p className="text-sm text-gray-600">
                3 {language === "en" ? "this week" : "cette semaine"}
              </p>
            </div>
          </div>
          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
            {language === "en" ? "View Calendar" : "Voir le calendrier"}
          </button>
        </div>

        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
            <div>
              <h4 className="font-bold text-gray-900">
                {language === "en" ? "Assignments Due" : "Devoirs à rendre"}
              </h4>
              <p className="text-sm text-gray-600">
                2 {language === "en" ? "pending" : "en attente"}
              </p>
            </div>
          </div>
          <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium">
            {language === "en" ? "View Assignments" : "Voir les devoirs"}
          </button>
        </div>

        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📢</span>
            </div>
            <div>
              <h4 className="font-bold text-gray-900">
                {language === "en" ? "New Announcements" : "Nouvelles annonces"}
              </h4>
              <p className="text-sm text-gray-600">
                5 {language === "en" ? "unread" : "non lues"}
              </p>
            </div>
          </div>
          <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 text-sm font-medium">
            {language === "en" ? "View Announcements" : "Voir les annonces"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedView;
