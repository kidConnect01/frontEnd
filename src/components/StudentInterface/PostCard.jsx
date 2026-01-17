import { useLanguage } from "../../context/LanguageContext";
import { t } from "../../utils/i18n";

const PostCard = ({
  post,
  onLike,
  onComment,
  commentInput,
  onCommentChange,
}) => {
  const { language } = useLanguage();

  const getStatusBadge = (status) => {
    const badges = {
      pending: {
        text: language === "en" ? "Pending" : "En attente",
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      published: {
        text: language === "en" ? "Published" : "Publié",
        color: "bg-green-100 text-green-800 border-green-200",
      },
      rejected: {
        text: language === "en" ? "Rejected" : "Rejeté",
        color: "bg-red-100 text-red-800 border-red-200",
      },
    };

    const badge = badges[status] || badges.pending;
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium border ${badge.color} whitespace-nowrap`}
      >
        {badge.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return language === "en" ? "Today" : "Aujourd'hui";
    if (diffDays === 1) return language === "en" ? "Yesterday" : "Hier";
    if (diffDays < 7)
      return language === "en"
        ? `${diffDays} days ago`
        : `Il y a ${diffDays} jours`;

    return date.toLocaleDateString(language === "en" ? "en-US" : "fr-FR", {
      month: "short",
      day: "numeric",
      year: diffDays > 365 ? "numeric" : undefined,
    });
  };

  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow duration-200">
      {/* Post Header */}
      <div className="flex flex-col xs:flex-row xs:justify-between xs:items-start mb-3 sm:mb-4 gap-2 xs:gap-0">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm sm:text-lg">{post.author.charAt(0)}</span>
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
              {post.author}
            </h4>
            <p className="text-xs sm:text-sm text-gray-500">
              {formatDate(post.createdAt)}
            </p>
          </div>
        </div>
        {getStatusBadge(post.status)}
      </div>

      {/* Post Content */}
      <div className="mb-3 sm:mb-4">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">
          {post.title}
        </h3>
        <p className="text-gray-700 whitespace-pre-line text-sm sm:text-base">
          {post.content}
        </p>
      </div>

      {/* Post Actions */}
      <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between pt-3 sm:pt-4 border-t border-gray-100 gap-3 xs:gap-0">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onLike(post.id)}
            className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors duration-200 text-sm sm:text-base"
            aria-label="Like post"
          >
            <span className="text-lg sm:text-xl">❤️</span>
            <span>{post.likes}</span>
          </button>
          <button
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm sm:text-base"
            aria-label="Comment on post"
          >
            <span className="text-lg sm:text-xl">💬</span>
            <span>{post.comments}</span>
          </button>
        </div>

        <div className="text-xs sm:text-sm text-gray-500 flex items-center">
          {language === "en" ? "Share" : "Partager"}
          <span className="ml-1 sm:ml-2">📤</span>
        </div>
      </div>

      {/* Comment Input */}
      {post.status === "published" && (
        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => onCommentChange(e.target.value)}
              placeholder={
                language === "en"
                  ? "Add a comment..."
                  : "Ajouter un commentaire..."
              }
              className="flex-1 input-field text-sm py-2"
              onKeyPress={(e) => e.key === "Enter" && onComment(post.id)}
            />
            <button
              onClick={() => onComment(post.id)}
              className="btn-primary px-4 py-2 text-sm sm:text-base"
            >
              {t("common.submit", language)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
