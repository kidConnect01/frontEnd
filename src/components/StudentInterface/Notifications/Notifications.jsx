import React, { useState } from "react";
import {
  FaBell,
  FaCheck,
  FaTrashAlt,
  FaFilter,
  FaEdit,
  FaFileAlt,
  FaBullhorn,
  FaComment,
  FaChartBar,
} from "react-icons/fa";
import { formatDistanceToNow } from "date-fns";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const Notifications = () => {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  // Mock notifications data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: t("notifications.postApproved", language),
      message: t("notifications.yourPostMathFun", language),
      type: "success",
      read: false,
      date: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      icon: "📝",
    },
    {
      id: 2,
      title: t("notifications.newAssignment", language),
      message: t("notifications.scienceProjectDue", language),
      type: "assignment",
      read: false,
      date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      icon: "📚",
    },
    {
      id: 3,
      title: t("notifications.classAnnouncement", language),
      message: t("notifications.parentTeacherMeeting", language),
      type: "announcement",
      read: true,
      date: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      icon: "📢",
    },
    {
      id: 4,
      title: t("notifications.postComment", language),
      message: t("notifications.johnCommented", language),
      type: "comment",
      read: true,
      date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      icon: "💬",
    },
    {
      id: 5,
      title: t("notifications.gradePosted", language),
      message: t("notifications.mathExamGrade", language),
      type: "grade",
      read: true,
      date: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
      icon: "📊",
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = notifications.filter((notif) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !notif.read;
    return notif.type === activeFilter;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeColor = (type) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-800 border-green-200";
      case "assignment":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "announcement":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "comment":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "grade":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "success":
        return <FaCheck className="text-green-500" />;
      case "assignment":
        return <FaFileAlt className="text-blue-500" />;
      case "announcement":
        return <FaBullhorn className="text-purple-500" />;
      case "comment":
        return <FaComment className="text-yellow-500" />;
      case "grade":
        return <FaChartBar className="text-red-500" />;
      default:
        return <FaBell className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <FaBell className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {t("notifications.title", language)}
              </h2>
              <p className="text-gray-600">
                {unreadCount} {t("notifications.unreadNotifications", language)}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={markAllAsRead}
              className="btn-primary flex items-center space-x-2 px-4 py-2"
              disabled={unreadCount === 0}
            >
              <FaCheck className="w-4 h-4" />
              <span>{t("notifications.markAllRead", language)}</span>
            </button>
            <button
              onClick={clearAll}
              className="btn-secondary flex items-center space-x-2 px-4 py-2"
              disabled={notifications.length === 0}
            >
              <FaTrashAlt className="w-4 h-4" />
              <span>{t("notifications.clearAll", language)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <FaFilter className="w-4 h-4" />
            <span className="font-medium">
              {t("notifications.filterBy", language)}:
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "all",
              "unread",
              "assignment",
              "announcement",
              "comment",
              "grade",
              "success",
            ].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {t(`notifications.filters.${filter}`, language)}
                {filter === "unread" && unreadCount > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {filteredNotifications.length > 0 ? (
          <div className="divide-y">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 transition-colors hover:bg-gray-50 ${
                  !notification.read ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex items-start">
                  {/* Icon */}
                  <div className="flex-shrink-0 mr-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getTypeColor(
                        notification.type
                      )}`}
                    >
                      {getTypeIcon(notification.type)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className={`font-semibold ${
                            !notification.read
                              ? "text-gray-900"
                              : "text-gray-700"
                          }`}
                        >
                          {notification.title}
                        </h3>
                        <p className="text-gray-600 mt-1">
                          {notification.message}
                        </p>
                      </div>
                      <span className="text-sm text-gray-500 ml-4 whitespace-nowrap">
                        {formatDistanceToNow(notification.date, {
                          addSuffix: true,
                        })}
                      </span>
                    </div>

                    {/* Type badge */}
                    <div className="flex items-center mt-3 space-x-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getTypeColor(
                          notification.type
                        )}`}
                      >
                        {t(
                          `notifications.types.${notification.type}`,
                          language
                        )}
                      </span>

                      {!notification.read && (
                        <span className="text-xs px-2 py-1 rounded-full bg-primary-100 text-primary-800">
                          {t("notifications.new", language)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 ml-4">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        aria-label={t("notifications.markAsRead", language)}
                        title={t("notifications.markAsRead", language)}
                      >
                        <FaCheck className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label={t("notifications.delete", language)}
                      title={t("notifications.delete", language)}
                    >
                      <FaTrashAlt className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FaBell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("notifications.noNotifications", language)}
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              {t("notifications.noNotificationsDesc", language)}
            </p>
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {t("notifications.notificationSettings", language)}
        </h3>
        <div className="space-y-4">
          {[
            "postApprovals",
            "newAssignments",
            "gradesPosted",
            "classAnnouncements",
            "comments",
          ].map((setting) => (
            <div key={setting} className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-800">
                  {t(`notifications.settings.${setting}.title`, language)}
                </h4>
                <p className="text-sm text-gray-600">
                  {t(`notifications.settings.${setting}.desc`, language)}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
