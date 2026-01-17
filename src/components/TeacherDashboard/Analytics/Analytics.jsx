import React, { useState } from "react";
import {
  FaChartLine,
  FaChartBar,
  FaUsers,
  FaBook,
  FaCalendarAlt,
  FaFilter,
  FaDownload,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const Analytics = () => {
  const { language } = useLanguage();
  const [timeRange, setTimeRange] = useState("month");

  // Mock analytics data
  const stats = [
    {
      title: t("analytics.totalStudents", language),
      value: "142",
      change: "+12",
      icon: <FaUsers className="w-6 h-6" />,
      color: "bg-blue-500",
      trend: "up",
    },
    {
      title: t("analytics.activeClasses", language),
      value: "8",
      change: "+2",
      icon: <FaBook className="w-6 h-6" />,
      color: "bg-green-500",
      trend: "up",
    },
    {
      title: t("analytics.avgEngagement", language),
      value: "78%",
      change: "+5%",
      icon: <FaChartLine className="w-6 h-6" />,
      color: "bg-purple-500",
      trend: "up",
    },
    {
      title: t("analytics.assignmentCompletion", language),
      value: "92%",
      change: "-3%",
      icon: <FaCalendarAlt className="w-6 h-6" />,
      color: "bg-yellow-500",
      trend: "down",
    },
  ];

  const classPerformance = [
    { name: t("analytics.grade5A", language), completion: 95, engagement: 85 },
    { name: t("analytics.grade5B", language), completion: 88, engagement: 78 },
    { name: t("analytics.grade6A", language), completion: 92, engagement: 82 },
    { name: t("analytics.grade6B", language), completion: 85, engagement: 75 },
    { name: t("analytics.grade7A", language), completion: 90, engagement: 80 },
  ];

  const postActivity = [
    { day: t("analytics.mon", language), posts: 12, likes: 45, comments: 8 },
    { day: t("analytics.tue", language), posts: 8, likes: 32, comments: 5 },
    { day: t("analytics.wed", language), posts: 15, likes: 58, comments: 12 },
    { day: t("analytics.thu", language), posts: 10, likes: 40, comments: 7 },
    { day: t("analytics.fri", language), posts: 14, likes: 52, comments: 10 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {t("analytics.title", language)}
          </h2>
          <p className="text-gray-600">{t("analytics.subtitle", language)}</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {["week", "month", "quarter", "year"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  timeRange === range
                    ? "bg-white shadow-sm text-gray-800"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {t(`analytics.timeRanges.${range}`, language)}
              </button>
            ))}
          </div>
          <button className="btn-secondary flex items-center space-x-2 px-4 py-2">
            <FaDownload className="w-4 h-4" />
            <span>{t("analytics.export", language)}</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-full ${stat.color} bg-opacity-10`}>
                <div className={stat.color.replace("bg-", "text-")}>
                  {stat.icon}
                </div>
              </div>
              <span
                className={`flex items-center text-sm font-medium ${
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {stat.trend === "up" ? (
                  <FaArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <FaArrowDown className="w-3 h-3 mr-1" />
                )}
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
            <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Performance */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">
              {t("analytics.classPerformance", language)}
            </h3>
            <FaFilter className="w-4 h-4 text-gray-400" />
          </div>

          <div className="space-y-4">
            {classPerformance.map((cls, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">{cls.name}</span>
                  <span className="text-sm text-gray-600">
                    {cls.completion}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${cls.completion}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {t("analytics.engagement", language)}: {cls.engagement}%
                  </span>
                  <span>
                    {cls.completion > 90
                      ? t("analytics.excellent", language)
                      : t("analytics.good", language)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Post Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">
              {t("analytics.postActivity", language)}
            </h3>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-green-500 focus:border-transparent">
              <option>{t("analytics.thisWeek", language)}</option>
              <option>{t("analytics.lastWeek", language)}</option>
            </select>
          </div>

          <div className="space-y-4">
            {postActivity.map((day, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="font-medium text-gray-700 w-12">
                  {day.day}
                </span>
                <div className="flex-1 ml-4">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {t("analytics.posts", language)}:
                      </span>
                      <span className="font-semibold text-gray-800">
                        {day.posts}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {t("analytics.likes", language)}:
                      </span>
                      <span className="font-semibold text-gray-800">
                        {day.likes}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {t("analytics.comments", language)}:
                      </span>
                      <span className="font-semibold text-gray-800">
                        {day.comments}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  {t("analytics.weeklyTotal", language)}
                </p>
                <p className="text-xl font-bold text-gray-800">
                  59 {t("analytics.posts", language).toLowerCase()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-green-600 font-medium">
                  +18% {t("analytics.fromLastWeek", language)}
                </p>
                <p className="text-sm text-gray-600">
                  {t("analytics.avgPerDay", language)}: 11.8
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Analysis */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">
            {t("analytics.subjectAnalysis", language)}
          </h3>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            {t("analytics.viewDetails", language)}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {["Mathematics", "Science", "English", "History"].map(
            (subject, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4"
              >
                <h4 className="font-semibold text-gray-800 mb-3">{subject}</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        {t("analytics.avgScore", language)}
                      </span>
                      <span className="font-medium">{85 + index * 3}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${85 + index * 3}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        {t("analytics.completion", language)}
                      </span>
                      <span className="font-medium">{90 - index * 2}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${90 - index * 2}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {t("analytics.assignments", language)}: {12 - index}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Student Engagement */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          {t("analytics.studentEngagement", language)}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.studentName", language)}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.class", language)}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.posts", language)}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.comments", language)}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.assignmentCompletion", language)}
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                  {t("analytics.engagementScore", language)}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="py-3 px-4">Student {i}</td>
                  <td className="py-3 px-4 text-gray-600">
                    Grade {5 + Math.floor(i / 2)}
                  </td>
                  <td className="py-3 px-4">{8 + i}</td>
                  <td className="py-3 px-4">{12 + i}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <span className="w-12">{85 + i}%</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2 ml-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${85 + i}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        85 + i > 90
                          ? "bg-green-100 text-green-800"
                          : 85 + i > 80
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {85 + i > 90
                        ? t("analytics.high", language)
                        : 85 + i > 80
                        ? t("analytics.medium", language)
                        : t("analytics.low", language)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            {t("analytics.showing", language)} 5 {t("analytics.of", language)}{" "}
            142 {t("analytics.students", language)}
          </p>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            {t("analytics.viewAll", language)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
