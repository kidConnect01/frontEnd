import React, { useState } from "react";
import {
  FaBook,
  FaFilter,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaFileAlt,
  FaDownload,
  FaEye,
  FaChevronDown,
  FaSort,
} from "react-icons/fa";
import { format, isPast, isToday, differenceInDays } from "date-fns";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const Assignments = () => {
  const { language } = useLanguage();
  const [activeChild, setActiveChild] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate");
  const [expandedId, setExpandedId] = useState(null);

  // Mock children data
  const children = [
    { id: "child1", name: "Emma Wilson", grade: "Grade 5A" },
    { id: "child2", name: "Noah Wilson", grade: "Grade 6B" },
  ];

  // Mock assignments data
  const [assignments] = useState([
    {
      id: 1,
      title: t("parentAssignments.mathFractions", language),
      subject: "Mathematics",
      childId: "child1",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // 3 days from now
      status: "pending",
      submitted: false,
      grade: null,
      totalPoints: 100,
      description: t("parentAssignments.mathFractionsDesc", language),
      attachments: 2,
    },
    {
      id: 2,
      title: t("parentAssignments.scienceReport", language),
      subject: "Science",
      childId: "child1",
      dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1), // 1 day ago
      status: "submitted",
      submitted: true,
      grade: "A-",
      totalPoints: 150,
      description: t("parentAssignments.scienceReportDesc", language),
      attachments: 1,
    },
    {
      id: 3,
      title: t("parentAssignments.englishEssay", language),
      subject: "English",
      childId: "child2",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days from now
      status: "pending",
      submitted: false,
      grade: null,
      totalPoints: 80,
      description: t("parentAssignments.englishEssayDesc", language),
      attachments: 0,
    },
    {
      id: 4,
      title: t("parentAssignments.historyProject", language),
      subject: "History",
      childId: "child2",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day from now
      status: "pending",
      submitted: false,
      grade: null,
      totalPoints: 50,
      description: t("parentAssignments.historyProjectDesc", language),
      attachments: 3,
    },
    {
      id: 5,
      title: t("parentAssignments.artPortfolio", language),
      subject: "Art",
      childId: "child1",
      dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
      status: "graded",
      submitted: true,
      grade: "B+",
      totalPoints: 75,
      description: t("parentAssignments.artPortfolioDesc", language),
      attachments: 4,
    },
  ]);

  const getStatusInfo = (assignment) => {
    if (assignment.status === "graded") {
      return {
        color: "bg-green-100 text-green-800",
        icon: <FaCheckCircle className="w-4 h-4" />,
        text: t("parentAssignments.graded", language),
      };
    }

    if (assignment.submitted) {
      return {
        color: "bg-blue-100 text-blue-800",
        icon: <FaCheckCircle className="w-4 h-4" />,
        text: t("parentAssignments.submitted", language),
      };
    }

    if (isPast(assignment.dueDate)) {
      return {
        color: "bg-red-100 text-red-800",
        icon: <FaExclamationCircle className="w-4 h-4" />,
        text: t("parentAssignments.overdue", language),
      };
    }

    const daysUntilDue = differenceInDays(assignment.dueDate, new Date());
    if (daysUntilDue === 0) {
      return {
        color: "bg-orange-100 text-orange-800",
        icon: <FaClock className="w-4 h-4" />,
        text: t("parentAssignments.dueToday", language),
      };
    }

    if (daysUntilDue <= 3) {
      return {
        color: "bg-yellow-100 text-yellow-800",
        icon: <FaClock className="w-4 h-4" />,
        text: t("parentAssignments.dueSoon", language),
      };
    }

    return {
      color: "bg-gray-100 text-gray-800",
      icon: <FaClock className="w-4 h-4" />,
      text: t("parentAssignments.pending", language),
    };
  };

  const getDueDateText = (dueDate) => {
    if (isToday(dueDate)) {
      return t("parentAssignments.today", language);
    }

    const daysDiff = differenceInDays(dueDate, new Date());
    if (daysDiff === 1) {
      return t("parentAssignments.tomorrow", language);
    }

    if (daysDiff > 0) {
      return t("parentAssignments.inDays", { days: daysDiff }, language);
    }

    return t(
      "parentAssignments.overdueDays",
      { days: Math.abs(daysDiff) },
      language
    );
  };

  const filteredAssignments = assignments
    .filter((assignment) => {
      if (activeChild !== "all" && assignment.childId !== activeChild)
        return false;
      if (activeFilter !== "all") {
        if (activeFilter === "pending") return !assignment.submitted;
        if (activeFilter === "submitted")
          return assignment.submitted && assignment.status !== "graded";
        if (activeFilter === "graded") return assignment.status === "graded";
        if (activeFilter === "overdue")
          return isPast(assignment.dueDate) && !assignment.submitted;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "dueDate") return a.dueDate - b.dueDate;
      if (sortBy === "subject") return a.subject.localeCompare(b.subject);
      if (sortBy === "child") return a.childId.localeCompare(b.childId);
      return 0;
    });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const pendingCount = assignments.filter((a) => !a.submitted).length;
  const overdueCount = assignments.filter(
    (a) => isPast(a.dueDate) && !a.submitted
  ).length;
  const gradedCount = assignments.filter((a) => a.status === "graded").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {t("parentAssignments.title", language)}
            </h2>
            <p className="text-gray-600">
              {t("parentAssignments.subtitle", language)}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">
                  {pendingCount}
                </div>
                <div className="text-sm text-gray-600">
                  {t("parentAssignments.pending", language)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {overdueCount}
                </div>
                <div className="text-sm text-gray-600">
                  {t("parentAssignments.overdue", language)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {gradedCount}
                </div>
                <div className="text-sm text-gray-600">
                  {t("parentAssignments.graded", language)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Child Filter */}
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-700">
              {t("parentAssignments.view", language)}:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveChild("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeChild === "all"
                    ? "bg-accent-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {t("parentAssignments.allChildren", language)}
              </button>
              {children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setActiveChild(child.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeChild === child.id
                      ? "bg-accent-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {child.name}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter and Sort */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <FaFilter className="w-4 h-4 text-gray-400" />
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent-500 focus:border-transparent"
              >
                <option value="all">
                  {t("parentAssignments.allStatus", language)}
                </option>
                <option value="pending">
                  {t("parentAssignments.pending", language)}
                </option>
                <option value="submitted">
                  {t("parentAssignments.submitted", language)}
                </option>
                <option value="graded">
                  {t("parentAssignments.graded", language)}
                </option>
                <option value="overdue">
                  {t("parentAssignments.overdue", language)}
                </option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <FaSort className="w-4 h-4 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-accent-500 focus:border-transparent"
              >
                <option value="dueDate">
                  {t("parentAssignments.sortByDueDate", language)}
                </option>
                <option value="subject">
                  {t("parentAssignments.sortBySubject", language)}
                </option>
                <option value="child">
                  {t("parentAssignments.sortByChild", language)}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {filteredAssignments.map((assignment) => {
          const child = children.find((c) => c.id === assignment.childId);
          const statusInfo = getStatusInfo(assignment);

          return (
            <div
              key={assignment.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden border-l-4 border-accent-500"
            >
              <div className="p-6">
                {/* Assignment Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div
                        className={`p-2 rounded-lg ${
                          assignment.subject === "Mathematics"
                            ? "bg-blue-100"
                            : assignment.subject === "Science"
                            ? "bg-green-100"
                            : assignment.subject === "English"
                            ? "bg-purple-100"
                            : assignment.subject === "History"
                            ? "bg-yellow-100"
                            : "bg-pink-100"
                        }`}
                      >
                        <FaBook
                          className={`w-5 h-5 ${
                            assignment.subject === "Mathematics"
                              ? "text-blue-600"
                              : assignment.subject === "Science"
                              ? "text-green-600"
                              : assignment.subject === "English"
                              ? "text-purple-600"
                              : assignment.subject === "History"
                              ? "text-yellow-600"
                              : "text-pink-600"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {assignment.title}
                        </h3>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span>{assignment.subject}</span>
                          <span>•</span>
                          <span>
                            {child?.name} ({child?.grade})
                          </span>
                          <span>•</span>
                          <span>
                            {assignment.totalPoints}{" "}
                            {t("parentAssignments.points", language)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-2 ml-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${statusInfo.color}`}
                    >
                      {statusInfo.icon}
                      <span>{statusInfo.text}</span>
                    </span>
                    <div className="text-sm text-gray-600 flex items-center space-x-1">
                      <FaCalendarAlt className="w-3 h-3" />
                      <span>{getDueDateText(assignment.dueDate)}</span>
                      <span className="text-gray-400">•</span>
                      <span>{format(assignment.dueDate, "MMM d")}</span>
                    </div>
                  </div>
                </div>

                {/* Assignment Details */}
                <div
                  className={`${
                    expandedId === assignment.id ? "" : "line-clamp-2"
                  } text-gray-600 mb-4`}
                >
                  {assignment.description}
                </div>

                {/* Expand/Collapse */}
                {assignment.description.length > 100 && (
                  <button
                    onClick={() => toggleExpand(assignment.id)}
                    className="text-sm text-accent-600 hover:text-accent-700 font-medium flex items-center space-x-1 mb-4"
                  >
                    <span>
                      {expandedId === assignment.id
                        ? t("parentAssignments.showLess", language)
                        : t("parentAssignments.readMore", language)}
                    </span>
                    <FaChevronDown
                      className={`w-3 h-3 transition-transform ${
                        expandedId === assignment.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}

                {/* Attachments */}
                {assignment.attachments > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2 flex items-center space-x-2">
                      <FaFileAlt className="w-4 h-4" />
                      <span>
                        {assignment.attachments}{" "}
                        {t("parentAssignments.attachments", language)}
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: assignment.attachments }).map(
                        (_, i) => (
                          <button
                            key={i}
                            className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100"
                          >
                            <FaFileAlt className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-700">
                              {t("parentAssignments.assignmentFile", language)}{" "}
                              {i + 1}.pdf
                            </span>
                            <FaDownload className="w-4 h-4 text-accent-600" />
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Actions and Grade */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-4">
                    <button className="text-sm text-gray-600 hover:text-gray-800 flex items-center space-x-1">
                      <FaEye className="w-4 h-4" />
                      <span>
                        {t("parentAssignments.viewDetails", language)}
                      </span>
                    </button>
                    {!assignment.submitted && (
                      <button className="text-sm text-accent-600 hover:text-accent-700 font-medium">
                        {t("parentAssignments.remindChild", language)}
                      </button>
                    )}
                  </div>

                  {assignment.grade && (
                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        {t("parentAssignments.grade", language)}
                      </p>
                      <p className="text-xl font-bold text-green-600">
                        {assignment.grade}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredAssignments.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FaBook className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {t("parentAssignments.noAssignments", language)}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto">
            {t("parentAssignments.noAssignmentsDesc", language)}
          </p>
        </div>
      )}

      {/* Assignment Stats */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          {t("parentAssignments.assignmentStats", language)}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {children.map((child) => {
            const childAssignments = assignments.filter(
              (a) => a.childId === child.id
            );
            const completed = childAssignments.filter(
              (a) => a.submitted
            ).length;
            const avgGrade =
              childAssignments.filter((a) => a.grade).length > 0
                ? childAssignments.reduce(
                    (sum, a) => sum + (a.grade ? 85 : 0),
                    0
                  ) / childAssignments.filter((a) => a.grade).length
                : 0;

            return (
              <div
                key={child.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <h4 className="font-semibold text-gray-800 mb-4">
                  {child.name}
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        {t("parentAssignments.totalAssignments", language)}
                      </span>
                      <span className="font-medium">
                        {childAssignments.length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-accent-500 h-2 rounded-full"
                        style={{
                          width: `${(childAssignments.length / 10) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        {t("parentAssignments.completionRate", language)}
                      </span>
                      <span className="font-medium">
                        {Math.round(
                          (completed / childAssignments.length) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${
                            (completed / childAssignments.length) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  {avgGrade > 0 && (
                    <div className="text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">
                          {t("parentAssignments.averageGrade", language)}
                        </span>
                        <span className="font-medium text-green-600">
                          {avgGrade.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Overall Stats */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-4">
              {t("parentAssignments.overall", language)}
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">
                  {t("parentAssignments.pendingAssignments", language)}
                </span>
                <span className="font-medium text-orange-600">
                  {pendingCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">
                  {t("parentAssignments.overdueAssignments", language)}
                </span>
                <span className="font-medium text-red-600">{overdueCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">
                  {t("parentAssignments.gradedAssignments", language)}
                </span>
                <span className="font-medium text-green-600">
                  {gradedCount}
                </span>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  {t("parentAssignments.nextDueDate", language)}:{" "}
                  {format(new Date(Date.now() + 1000 * 60 * 60 * 24), "MMM d")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignments;
