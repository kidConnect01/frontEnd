import { useState } from "react";
import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import toast from "react-hot-toast";

const ContentModeration = () => {
  const { pendingPosts, publishedPosts, rejectPost, approvePost } = usePosts();
  const { language } = useLanguage();

  const [activeTab, setActiveTab] = useState("pending");
  const [modifications, setModifications] = useState({});
  const [rejectionReasons, setRejectionReasons] = useState({});

  const handleApprove = (postId) => {
    const modificationText = modifications[postId]?.trim();
    approvePost(postId, modificationText || undefined);
    setModifications((prev) => {
      const newMods = { ...prev };
      delete newMods[postId];
      return newMods;
    });
  };

  const handleReject = (postId) => {
    const reason =
      rejectionReasons[postId]?.trim() ||
      (language === "en"
        ? "Content violates guidelines"
        : "Le contenu viole les règles");
    rejectPost(postId, reason);
    setRejectionReasons((prev) => {
      const newReasons = { ...prev };
      delete newReasons[postId];
      return newReasons;
    });
  };

  const tabs = [
    {
      id: "pending",
      label: language === "en" ? "Pending Review" : "En attente",
      count: pendingPosts.length,
    },
    {
      id: "published",
      label: language === "en" ? "Published" : "Publiées",
      count: publishedPosts.length,
    },
  ];

  const getCurrentPosts = () => {
    switch (activeTab) {
      case "pending":
        return pendingPosts;
      case "published":
        return publishedPosts;
      default:
        return pendingPosts;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "en" ? "en-US" : "fr-FR", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {language === "en" ? "Content Moderation" : "Modération de contenu"}
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          {language === "en"
            ? "Review and approve student posts before they are published to the school community."
            : "Examinez et approuvez les publications des élèves avant qu'elles ne soient publiées dans la communauté scolaire."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-yellow-600 mb-1">
                {pendingPosts.length}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en"
                  ? "Pending Posts"
                  : "Publications en attente"}
              </div>
            </div>
            <div className="text-3xl">⏳</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                {publishedPosts.length}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en"
                  ? "Published Posts"
                  : "Publications publiées"}
              </div>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                24
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en"
                  ? "Hours Avg. Response"
                  : "Heures moy. de réponse"}
              </div>
            </div>
            <div className="text-3xl">⏰</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 overflow-hidden">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 text-center font-medium transition-colors duration-200 text-sm sm:text-base ${
                activeTab === tab.id
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id
                      ? "bg-green-100 text-green-600"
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

      {/* Posts List */}
      <div className="space-y-4 sm:space-y-6">
        {getCurrentPosts().length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-5xl sm:text-6xl mb-4">
              {activeTab === "pending" ? "✅" : "📝"}
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              {activeTab === "pending"
                ? language === "en"
                  ? "No posts to review"
                  : "Aucune publication à examiner"
                : language === "en"
                ? "No published posts yet"
                : "Aucune publication publiée pour le moment"}
            </h4>
            <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto">
              {activeTab === "pending"
                ? language === "en"
                  ? "All student posts have been reviewed. Check back later for new submissions."
                  : "Toutes les publications des élèves ont été examinées. Revenez plus tard pour de nouvelles soumissions."
                : language === "en"
                ? "Once you approve posts, they will appear here for the school community to see."
                : "Une fois que vous approuvez des publications, elles apparaîtront ici pour que la communauté scolaire puisse les voir."}
            </p>
          </div>
        ) : (
          getCurrentPosts().map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Post Header */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-lg">{post.author.charAt(0)}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {post.author}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {formatDate(post.createdAt)}
                        </p>
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      {post.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                        {post.category}
                      </span>
                      {post.approvedBy && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          {language === "en" ? "Approved by" : "Approuvé par"}{" "}
                          {post.approvedBy}
                        </span>
                      )}
                    </div>
                  </div>
                  {activeTab === "pending" && (
                    <div className="flex sm:flex-col gap-2 sm:gap-3">
                      <button
                        onClick={() => handleApprove(post.id)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium"
                      >
                        ✅ {language === "en" ? "Approve" : "Approuver"}
                      </button>
                      <button
                        onClick={() => handleReject(post.id)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium"
                      >
                        ❌ {language === "en" ? "Reject" : "Rejeter"}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-line">
                    {post.content}
                  </p>
                </div>
              </div>

              {/* Moderation Controls */}
              {activeTab === "pending" && (
                <div className="p-4 sm:p-6 bg-gray-50">
                  <div className="space-y-4">
                    {/* Edit Content */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === "en"
                          ? "Edit Content (Optional)"
                          : "Modifier le contenu (Optionnel)"}
                      </label>
                      <textarea
                        value={modifications[post.id] || post.content}
                        onChange={(e) =>
                          setModifications((prev) => ({
                            ...prev,
                            [post.id]: e.target.value,
                          }))
                        }
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all duration-200 text-sm"
                        placeholder={
                          language === "en"
                            ? "Make corrections if needed..."
                            : "Apportez des corrections si nécessaire..."
                        }
                      />
                    </div>

                    {/* Rejection Reason */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === "en"
                          ? "Rejection Reason (If rejecting)"
                          : "Raison du rejet (Si rejet)"}
                      </label>
                      <input
                        type="text"
                        value={rejectionReasons[post.id] || ""}
                        onChange={(e) =>
                          setRejectionReasons((prev) => ({
                            ...prev,
                            [post.id]: e.target.value,
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all duration-200 text-sm"
                        placeholder={
                          language === "en"
                            ? "e.g., Contains personal information"
                            : "ex: Contient des informations personnelles"
                        }
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        onClick={() => handleApprove(post.id)}
                        className="flex-1 sm:flex-none px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium flex items-center justify-center space-x-2"
                      >
                        <span>✅</span>
                        <span>
                          {language === "en"
                            ? "Approve & Publish"
                            : "Approuver & Publier"}
                        </span>
                      </button>
                      <button
                        onClick={() => handleReject(post.id)}
                        className="flex-1 sm:flex-none px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium flex items-center justify-center space-x-2"
                      >
                        <span>❌</span>
                        <span>
                          {language === "en"
                            ? "Reject Post"
                            : "Rejeter la publication"}
                        </span>
                      </button>
                      <button
                        onClick={() => {
                          setModifications((prev) => {
                            const newMods = { ...prev };
                            delete newMods[post.id];
                            return newMods;
                          });
                          setRejectionReasons((prev) => {
                            const newReasons = { ...prev };
                            delete newReasons[post.id];
                            return newReasons;
                          });
                        }}
                        className="flex-1 sm:flex-none px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
                      >
                        {language === "en" ? "Reset" : "Réinitialiser"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Published Info */}
              {activeTab === "published" && post.approvedBy && (
                <div className="p-4 sm:p-6 bg-green-50 border-t border-green-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">✅</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-800">
                        {language === "en"
                          ? "Approved and Published"
                          : "Approuvé et publié"}
                      </h4>
                      <p className="text-sm text-green-700">
                        {language === "en" ? "By" : "Par"} {post.approvedBy} •{" "}
                        {formatDate(post.approvedAt)}
                      </p>
                    </div>
                  </div>
                  {modifications[post.id] &&
                    modifications[post.id] !== post.content && (
                      <div className="mt-4 p-3 bg-white rounded-lg border border-green-200">
                        <p className="text-sm font-medium text-green-800 mb-2">
                          {language === "en"
                            ? "Edited by teacher:"
                            : "Modifié par l'enseignant :"}
                        </p>
                        <p className="text-sm text-gray-700">
                          {modifications[post.id]}
                        </p>
                      </div>
                    )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Guidelines */}
      <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="font-semibold text-blue-800 mb-3 flex items-center text-lg">
          <span className="mr-2">📋</span>
          {language === "en"
            ? "Moderation Guidelines"
            : "Consignes de modération"}
        </h4>
        <ul className="space-y-2 text-blue-700">
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>
              {language === "en"
                ? "Approve posts that are positive, educational, and follow school guidelines"
                : "Approuvez les publications positives, éducatives et conformes aux règles de l'école"}
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>
              {language === "en"
                ? "Edit posts to correct spelling, grammar, or improve clarity"
                : "Modifiez les publications pour corriger l'orthographe, la grammaire ou améliorer la clarté"}
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>
              {language === "en"
                ? "Reject posts containing personal information, bullying, or inappropriate content"
                : "Rejetez les publications contenant des informations personnelles, de l'intimidation ou du contenu inapproprié"}
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✓</span>
            <span>
              {language === "en"
                ? "Always provide a clear reason when rejecting posts"
                : "Toujours fournir une raison claire lors du rejet de publications"}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContentModeration;
