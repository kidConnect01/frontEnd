import React, { useState } from "react";
import {
  FaBullhorn,
  FaFilter,
  FaBook,
  FaCalendarAlt,
  FaExclamationTriangle,
  FaInfoCircle,
  FaBell,
  FaShare,
  FaBookmark,
  FaChevronDown,
} from "react-icons/fa";
import { format } from "date-fns";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const Announcements = () => {
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  // Mock announcements data
  const [announcements] = useState([
    {
      id: 1,
      title: t("parentAnnouncements.parentTeacher", language),
      content: t("parentAnnouncements.parentTeacherContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      priority: "high",
      class: "All Grades",
      teacher: "Ms. Johnson",
      read: false,
      attachments: 2,
    },
    {
      id: 2,
      title: t("parentAnnouncements.scienceFair", language),
      content: t("parentAnnouncements.scienceFairContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      priority: "medium",
      class: "Grades 5-6",
      teacher: "Mr. Davis",
      read: true,
      attachments: 1,
    },
    {
      id: 3,
      title: t("parentAnnouncements.schoolHoliday", language),
      content: t("parentAnnouncements.schoolHolidayContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
      priority: "high",
      class: "All Classes",
      teacher: "Principal Smith",
      read: true,
      attachments: 0,
    },
    {
      id: 4,
      title: t("parentAnnouncements.mathWorkshop", language),
      content: t("parentAnnouncements.mathWorkshopContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
      priority: "low",
      class: "Grade 5A",
      teacher: "Mrs. Wilson",
      read: true,
      attachments: 3,
    },
    {
      id: 5,
      title: t("parentAnnouncements.fieldTrip", language),
      content: t("parentAnnouncements.fieldTripContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
      priority: "medium",
      class: "Grade 5B",
      teacher: "Mr. Thompson",
      read: true,
      attachments: 2,
    },
  ]);

  const unreadCount = announcements.filter((a) => !a.read).length;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return <FaExclamationTriangle className="w-4 h-4" />;
      case "medium":
        return <FaInfoCircle className="w-4 h-4" />;
      default:
        return <FaBell className="w-4 h-4" />;
    }
  };

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !announcement.read;
    return announcement.priority === activeFilter;
  });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent-100 rounded-lg">
              <FaBullhorn className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {t("parentAnnouncements.title", language)}
              </h2>
              <p className="text-gray-600">
                {unreadCount}{" "}
                {t("parentAnnouncements.unreadAnnouncements", language)}
              </p>
            </div>
          </div>

          <button className="btn-primary flex items-center space-x-2 px-4 py-2">
            <FaBookmark className="w-4 h-4" />
            <span>{t("parentAnnouncements.viewBookmarked", language)}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <FaFilter className="w-4 h-4" />
              <span className="font-medium">
                {t("parentAnnouncements.filterBy", language)}:
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {["all", "unread", "high", "medium", "low"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === filter
                      ? "bg-accent-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t(`parentAnnouncements.filters.${filter}`, language)}
                  {filter === "unread" && unreadCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-accent-500 focus:border-transparent">
              <option>{t("parentAnnouncements.allClasses", language)}</option>
              <option>Grade 5A</option>
              <option>Grade 5B</option>
              <option>Grade 6A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`bg-white rounded-xl shadow-sm overflow-hidden border-l-4 ${
              announcement.priority === "high"
                ? "border-red-500"
                : announcement.priority === "medium"
                ? "border-yellow-500"
                : "border-blue-500"
            } ${!announcement.read ? "ring-2 ring-blue-100" : ""}`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-lg mt-1 ${getPriorityColor(
                      announcement.priority
                    )}`}
                  >
                    {getPriorityIcon(announcement.priority)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <h3
                        className={`text-lg font-semibold ${
                          !announcement.read ? "text-gray-900" : "text-gray-800"
                        }`}
                      >
                        {announcement.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                          announcement.priority
                        )}`}
                      >
                        {t(
                          `parentAnnouncements.priority.${announcement.priority}`,
                          language
                        )}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-3 h-3" />
                        <span>
                          {format(announcement.date, "MMM d, yyyy • h:mm a")}
                        </span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaBook className="w-3 h-3" />
                        <span>{announcement.class}</span>
                      </span>
                      <span className="text-gray-500">•</span>
                      <span>
                        {t("parentAnnouncements.by", language)}{" "}
                        {announcement.teacher}
                      </span>
                    </div>
                  </div>
                </div>

                {!announcement.read && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {t("parentAnnouncements.new", language)}
                  </span>
                )}
              </div>

              {/* Content Preview */}
              <div
                className={`${
                  expandedId === announcement.id ? "" : "line-clamp-3"
                } text-gray-600 mb-4`}
              >
                {announcement.content}
              </div>

              {/* Expand/Collapse */}
              <button
                onClick={() => toggleExpand(announcement.id)}
                className="text-sm text-accent-600 hover:text-accent-700 font-medium flex items-center space-x-1 mb-4"
              >
                <span>
                  {expandedId === announcement.id
                    ? t("parentAnnouncements.showLess", language)
                    : t("parentAnnouncements.readMore", language)}
                </span>
                <FaChevronDown
                  className={`w-3 h-3 transition-transform ${
                    expandedId === announcement.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Attachments */}
              {announcement.attachments > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">
                    {announcement.attachments}{" "}
                    {t("parentAnnouncements.attachments", language)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: announcement.attachments }).map(
                      (_, i) => (
                        <div
                          key={i}
                          className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <FaBook className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {t("parentAnnouncements.attachment", language)}{" "}
                            {i + 1}.pdf
                          </span>
                          <button className="text-accent-600 hover:text-accent-700 text-sm font-medium">
                            {t("parentAnnouncements.download", language)}
                          </button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button className="text-sm text-gray-600 hover:text-gray-800 flex items-center space-x-1">
                    <FaShare className="w-4 h-4" />
                    <span>{t("parentAnnouncements.share", language)}</span>
                  </button>
                  <button className="text-sm text-gray-600 hover:text-gray-800 flex items-center space-x-1">
                    <FaBookmark className="w-4 h-4" />
                    <span>{t("parentAnnouncements.bookmark", language)}</span>
                  </button>
                </div>

                <div className="flex items-center space-x-3">
                  {!announcement.read && (
                    <button className="text-sm text-gray-600 hover:text-green-600">
                      {t("parentAnnouncements.markAsRead", language)}
                    </button>
                  )}
                  <button className="text-sm text-accent-600 hover:text-accent-700 font-medium">
                    {t("parentAnnouncements.replyToTeacher", language)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredAnnouncements.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FaBullhorn className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t("parentAnnouncements.noAnnouncements", language)}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            {t("parentAnnouncements.noAnnouncementsDesc", language)}
          </p>
        </div>
      )}

      {/* Important Dates */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          {t("parentAnnouncements.importantDates", language)}
        </h3>

        <div className="space-y-4">
          {[
            {
              date: "Mar 15",
              title: t("parentAnnouncements.parentTeacherDate", language),
              type: "meeting",
            },
            {
              date: "Mar 22",
              title: t("parentAnnouncements.scienceFairDate", language),
              type: "event",
            },
            {
              date: "Mar 28",
              title: t("parentAnnouncements.termEnds", language),
              type: "academic",
            },
            {
              date: "Apr 2-6",
              title: t("parentAnnouncements.springBreak", language),
              type: "holiday",
            },
          ].map((date, index) => (
            <div
              key={index}
              className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-16 flex-shrink-0">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-600">
                    {date.date.split(" ")[0]}
                  </div>
                  {date.date.includes(" ") && (
                    <div className="text-sm font-medium text-gray-600">
                      {date.date.split(" ")[1]}
                    </div>
                  )}
                </div>
              </div>
              <div className="ml-4">
                <h4 className="font-medium text-gray-800">{date.title}</h4>
                <p className="text-sm text-gray-600">
                  {t(`parentAnnouncements.dateTypes.${date.type}`, language)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
