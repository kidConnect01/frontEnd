import { useState } from "react";
import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import PostCard from "../PostCard";

const Home = () => {
  const { publishedPosts, likePost, addComment } = usePosts();
  const { language } = useLanguage();

  const [commentInputs, setCommentInputs] = useState({});

  const handleLike = (postId) => {
    likePost(postId);
  };

  const handleComment = (postId) => {
    if (commentInputs[postId]?.trim()) {
      addComment(postId);
      setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
    }
  };

  const handleCommentChange = (postId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  return (
    <div className="w-full">
      {/* Welcome Section */}
      <div className="mb-6 sm:mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            {language === "en"
              ? "Welcome to Your School Community!"
              : "Bienvenue dans votre communauté scolaire !"}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base">
            {language === "en"
              ? "Share your achievements, connect with classmates, and stay updated with school activities."
              : "Partagez vos réalisations, connectez-vous avec vos camarades et restez informé des activités scolaires."}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 xs:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">
            {publishedPosts.length}
          </div>
          <div className="text-xs sm:text-sm text-gray-600">
            {language === "en" ? "Published Posts" : "Publications Publiées"}
          </div>
        </div>
        <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">
            12
          </div>
          <div className="text-xs sm:text-sm text-gray-600">
            {language === "en" ? "Classmates Online" : "Camarades en Ligne"}
          </div>
        </div>
        <div className="col-span-2 xs:col-span-1 bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1 sm:mb-2">
            5
          </div>
          <div className="text-xs sm:text-sm text-gray-600">
            {language === "en" ? "Upcoming Events" : "Événements à Venir"}
          </div>
        </div>
      </div>

      {/* Feed Section */}
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-0">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
            {language === "en" ? "Recent Posts" : "Publications Récentes"}
          </h3>
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-gray-500 text-sm hidden xs:inline">
              {language === "en" ? "Sorted by Newest" : "Trié par plus récent"}
            </span>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full xs:w-auto">
              <option>{language === "en" ? "All" : "Tous"}</option>
              <option>{language === "en" ? "Science" : "Science"}</option>
              <option>{language === "en" ? "Sports" : "Sports"}</option>
              <option>{language === "en" ? "Art" : "Art"}</option>
            </select>
          </div>
        </div>

        {/* Posts Feed */}
        {publishedPosts.length === 0 ? (
          <div className="text-center py-8 sm:py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">📝</div>
            <h4 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              {language === "en"
                ? "No posts yet"
                : "Aucune publication pour le moment"}
            </h4>
            <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto px-4">
              {language === "en"
                ? "Be the first to share something with your class!"
                : "Soyez le premier à partager quelque chose avec votre classe !"}
            </p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {publishedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                commentInput={commentInputs[post.id] || ""}
                onCommentChange={(value) => handleCommentChange(post.id, value)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className="mt-8 sm:mt-12">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
          {language === "en" ? "Popular Categories" : "Catégories Populaires"}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {["science", "sports", "art", "music"].map((category) => (
            <div
              key={category}
              className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 text-center cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">
                {category === "science" && "🔬"}
                {category === "sports" && "⚽"}
                {category === "art" && "🎨"}
                {category === "music" && "🎵"}
              </div>
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base capitalize">
                {language === "en"
                  ? category
                  : category === "science"
                  ? "Science"
                  : category === "sports"
                  ? "Sports"
                  : category === "art"
                  ? "Art"
                  : "Musique"}
              </h4>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {publishedPosts.filter((p) => p.category === category).length}
                {language === "en" ? " posts" : " publications"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
