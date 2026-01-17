import React, { useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaUsers,
  FaBook,
  FaDownload,
  FaEye,
  FaEdit,
  FaTrashAlt,
  FaFileAlt,
  FaClipboardList,
} from "react-icons/fa";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const Assignments = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Mock assignments data
  const [assignments] = useState([
    {
      id: 1,
      title: t("assignments.mathFractions", language),
      subject: "Mathematics",
      class: "Grade 5A",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // 3 days from now
      totalPoints: 100,
      submissions: 24,
      totalStudents: 28,
      status: "active",
      type: "homework",
      attachments: 2,
    },
    {
      id: 2,
      title: t("assignments.scienceExperiment", language),
      subject: "Science",
      class: "Grade 5B",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days from now
      totalPoints: 150,
      submissions: 15,
      totalStudents: 30,
      status: "active",
      type: "project",
      attachments: 3,
    },
    {
      id: 3,
      title: t("assignments.essayWriting", language),
      subject: "English",
      class: "Grade 5A",
      dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      totalPoints: 80,
      submissions: 26,
      totalStudents: 28,
      status: "graded",
      type: "essay",
      attachments: 1,
    },
    {
      id: 4,
      title: t("assignments.historyTimeline", language),
      subject: "History",
      class: "Grade 5B",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day from now
      totalPoints: 50,
      submissions: 18,
      totalStudents: 30,
      status: "active",
      type: "project",
      attachments: 0,
    },
  ]);

  const stats = [
    {
      title: t("assignments.totalAssignments", language),
      value: assignments.length,
      change: "+2",
      icon: <FaBook className="w-6 h-6" />,
      color: "bg-blue-500",
    },
    {
      title: t("assignments.pendingGrading", language),
      value: assignments.filter(
        (a) => a.status === "active" && a.submissions > 0
      ).length,
      change: "-1",
      icon: <FaUsers className="w-6 h-6" />,
      color: "bg-green-500",
    },
    {
      title: t("assignments.averageCompletion", language),
      value: "78%",
      change: "+5%",
      icon: <FaCalendarAlt className="w-6 h-6" />,
      color: "bg-purple-500",
    },
    {
      title: t("assignments.overdue", language),
      value: assignments.filter(
        (a) => new Date(a.dueDate) < new Date() && a.status === "active"
      ).length,
      change: "0",
      icon: <FaFilter className="w-6 h-6" />,
      color: "bg-red-500",
    },
  ];

  const formatDate = (date) => {
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return t("assignments.dueToday", language);
    if (diffDays === 1) return t("assignments.dueTomorrow", language);
    if (diffDays < 0)
      return t("assignments.overdueBy", language, { days: Math.abs(diffDays) });
    return t("assignments.dueInDays", language, { days: diffDays });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "graded":
        return "bg-blue-100 text-blue-800";
      case "draft":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "project":
        return "📊";
      case "homework":
        return "📝";
      case "essay":
        return "📄";
      case "quiz":
        return "📋";
      default:
        return "📚";
    }
  };

  const filteredAssignments = assignments.filter((assignment) => {
    if (activeTab === "all") return true;
    return assignment.status === activeTab;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {t("assignments.title", language)}
          </h2>
          <p className="text-gray-600">{t("assignments.subtitle", language)}</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2 px-4 py-3"
        >
          <FaPlus className="w-4 h-4" />
          <span>{t("assignments.createAssignment", language)}</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <div className="flex items-baseline mt-2">
                  <span className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </span>
                  <span
                    className={`ml-2 text-sm font-medium ${
                      stat.change.startsWith("+")
                        ? "text-green-600"
                        : stat.change.startsWith("-")
                        ? "text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-full ${stat.color} bg-opacity-10`}>
                <div className={stat.color.replace("bg-", "text-")}>
                  {stat.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs and Search */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {["all", "active", "graded", "draft"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {t(`assignments.tabs.${tab}`, language)}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative flex-1 md:w-64">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="search"
                placeholder={t("assignments.searchPlaceholder", language)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <button className="btn-secondary flex items-center space-x-2 px-4 py-2">
              <FaFilter className="w-4 h-4" />
              <span>{t("assignments.filter", language)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <div className="p-6">
              {/* Assignment Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getTypeIcon(assignment.type)}</div>
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {assignment.title}
                    </h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-sm text-gray-600">
                        {assignment.subject}
                      </span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">
                        {assignment.class}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    assignment.status
                  )}`}
                >
                  {t(`assignments.status.${assignment.status}`, language)}
                </span>
              </div>

              {/* Assignment Details */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <FaCalendarAlt className="w-4 h-4" />
                      <span
                        className={
                          new Date(assignment.dueDate) < new Date()
                            ? "text-red-600 font-medium"
                            : ""
                        }
                      >
                        {formatDate(assignment.dueDate)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <FaFileAlt className="w-4 h-4" />
                      <span>
                        {assignment.totalPoints}{" "}
                        {t("assignments.points", language)}
                      </span>
                    </div>
                  </div>

                  {assignment.attachments > 0 && (
                    <div className="text-sm text-gray-600">
                      {assignment.attachments}{" "}
                      {t("assignments.attachments", language)}
                    </div>
                  )}
                </div>

                {/* Submission Progress */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">
                      {t("assignments.submissions", language)}
                    </span>
                    <span className="font-medium">
                      {assignment.submissions}/{assignment.totalStudents} (
                      {Math.round(
                        (assignment.submissions / assignment.totalStudents) *
                          100
                      )}
                      %)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${
                          (assignment.submissions / assignment.totalStudents) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                      <FaEye className="w-4 h-4" />
                      <span>{t("assignments.view", language)}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                      <FaDownload className="w-4 h-4" />
                      <span>{t("assignments.download", language)}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg">
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg">
                      <FaTrashAlt className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Assignment Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  {t("assignments.createNewAssignment", language)}
                </h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("assignments.assignmentTitle", language)}
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder={t("assignments.titlePlaceholder", language)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("assignments.subject", language)}
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>
                        {t("assignments.selectSubject", language)}
                      </option>
                      <option>Mathematics</option>
                      <option>Science</option>
                      <option>English</option>
                      <option>History</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("assignments.class", language)}
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>{t("assignments.selectClass", language)}</option>
                      <option>Grade 5A</option>
                      <option>Grade 5B</option>
                      <option>Grade 6A</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("assignments.dueDate", language)}
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("assignments.totalPoints", language)}
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("assignments.instructions", language)}
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder={t(
                      "assignments.instructionsPlaceholder",
                      language
                    )}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("assignments.attachments", language)}
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                      <FaDownload className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-gray-600 mb-2">
                      {t("assignments.dragDropFiles", language)}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      {t("assignments.fileTypes", language)}
                    </p>
                    <button type="button" className="btn-secondary px-4 py-2">
                      {t("assignments.browseFiles", language)}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 text-gray-700 hover:text-gray-900"
                  >
                    {t("assignments.cancel", language)}
                  </button>
                  <button type="submit" className="btn-primary px-4 py-2">
                    {t("assignments.createAssignment", language)}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
