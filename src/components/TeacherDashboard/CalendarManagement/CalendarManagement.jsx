import React, { useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrashAlt,
  FaCalendarAlt,
  FaUsers,
  FaBell,
  FaShare,
  FaCopy,
  FaCheck,
  FaTimes,
} from "react-icons/fa";
import { format, addDays, startOfWeek } from "date-fns";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const CalendarManagement = () => {
  const { language } = useLanguage();
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock events data
  const [events, setEvents] = useState([
    {
      id: 1,
      title: t("calendarManagement.parentTeacher", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
      time: "3:00 PM - 4:30 PM",
      type: "meeting",
      class: "Grade 5A",
      recurring: false,
      color: "bg-blue-100 border-blue-200",
    },
    {
      id: 2,
      title: t("calendarManagement.mathTest", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 18),
      time: "10:00 AM - 11:30 AM",
      type: "exam",
      class: "All Classes",
      recurring: false,
      color: "bg-red-100 border-red-200",
    },
    {
      id: 3,
      title: t("calendarManagement.scienceFair", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 22),
      time: "9:00 AM - 2:00 PM",
      type: "event",
      class: "Grade 5-6",
      recurring: false,
      color: "bg-green-100 border-green-200",
    },
    {
      id: 4,
      title: t("calendarManagement.staffMeeting", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 25),
      time: "2:00 PM - 3:30 PM",
      type: "meeting",
      class: "Staff",
      recurring: true,
      color: "bg-purple-100 border-purple-200",
    },
  ]);

  // Week view days
  const weekStart = startOfWeek(new Date());
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const getEventTypeIcon = (type) => {
    switch (type) {
      case "meeting":
        return <FaUsers className="w-4 h-4" />;
      case "exam":
        return "📝";
      case "event":
        return "🎉";
      default:
        return <FaCalendarAlt className="w-4 h-4" />;
    }
  };

  const getEventsForDate = (date) => {
    return events.filter(
      (event) => format(event.date, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {t("calendarManagement.title", language)}
          </h2>
          <p className="text-gray-600">
            {t("calendarManagement.subtitle", language)}
          </p>
        </div>
        <button
          onClick={() => setShowEventModal(true)}
          className="btn-primary flex items-center space-x-2 px-4 py-3"
        >
          <FaPlus className="w-4 h-4" />
          <span>{t("calendarManagement.addEvent", language)}</span>
        </button>
      </div>

      {/* Week View */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {t("calendarManagement.weekView", language)}:{" "}
          {format(weekStart, "MMM d")} -{" "}
          {format(addDays(weekStart, 6), "MMM d, yyyy")}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
          {weekDays.map((day) => {
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={day.toString()}
                className={`border rounded-lg p-3 min-h-[200px] ${
                  format(day, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")
                    ? "border-green-300 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-medium text-gray-600">
                      {t(
                        `calendarManagement.days.${format(
                          day,
                          "EEE"
                        ).toLowerCase()}`,
                        language
                      )}
                    </div>
                    <div
                      className={`text-lg font-bold ${
                        format(day, "yyyy-MM-dd") ===
                        format(new Date(), "yyyy-MM-dd")
                          ? "text-green-600"
                          : "text-gray-800"
                      }`}
                    >
                      {format(day, "d")}
                    </div>
                  </div>
                  {format(day, "yyyy-MM-dd") ===
                    format(new Date(), "yyyy-MM-dd") && (
                    <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                      {t("calendarManagement.today", language)}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {dayEvents.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs p-2 rounded border ${event.color} truncate`}
                      title={event.title}
                    >
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="text-gray-600 text-xs mt-1">
                        {event.time}
                      </div>
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-xs text-gray-500 text-center">
                      +{dayEvents.length - 3}{" "}
                      {t("calendarManagement.more", language)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">
            {t("calendarManagement.upcomingEvents", language)}
          </h3>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            {t("calendarManagement.viewAll", language)}
          </button>
        </div>

        <div className="space-y-4">
          {events
            .filter((event) => event.date >= new Date())
            .sort((a, b) => a.date - b.date)
            .slice(0, 5)
            .map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${event.color}`}>
                    {getEventTypeIcon(event.type)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {event.title}
                    </h4>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <FaCalendarAlt className="w-3 h-3" />
                        <span>{format(event.date, "MMM d, yyyy")}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaBell className="w-3 h-3" />
                        <span>{event.time}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaUsers className="w-3 h-3" />
                        <span>{event.class}</span>
                      </span>
                    </div>
                    {event.recurring && (
                      <span className="inline-block mt-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                        {t("calendarManagement.recurring", language)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      /* Edit event */
                    }}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                    title={t("calendarManagement.edit", language)}
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    title={t("calendarManagement.delete", language)}
                  >
                    <FaTrashAlt className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Event Categories */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          {t("calendarManagement.eventCategories", language)}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              type: "meeting",
              color: "bg-blue-500",
              count: 8,
              title: t("calendarManagement.meetings", language),
            },
            {
              type: "exam",
              color: "bg-red-500",
              count: 12,
              title: t("calendarManagement.exams", language),
            },
            {
              type: "event",
              color: "bg-green-500",
              count: 6,
              title: t("calendarManagement.schoolEvents", language),
            },
            {
              type: "holiday",
              color: "bg-purple-500",
              count: 4,
              title: t("calendarManagement.holidays", language),
            },
          ].map((category) => (
            <div
              key={category.type}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}
                >
                  <FaCalendarAlt className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold text-gray-800">
                  {category.count}
                </span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">
                {category.title}
              </h4>
              <p className="text-sm text-gray-600">
                {t("calendarManagement.scheduledThisMonth", language)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Create Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  {t("calendarManagement.createEvent", language)}
                </h3>
                <button
                  onClick={() => setShowEventModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("calendarManagement.eventTitle", language)}
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder={t(
                      "calendarManagement.titlePlaceholder",
                      language
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("calendarManagement.date", language)}
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("calendarManagement.time", language)}
                    </label>
                    <input
                      type="time"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("calendarManagement.eventType", language)}
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option value="meeting">
                        {t("calendarManagement.meeting", language)}
                      </option>
                      <option value="exam">
                        {t("calendarManagement.exam", language)}
                      </option>
                      <option value="event">
                        {t("calendarManagement.schoolEvent", language)}
                      </option>
                      <option value="holiday">
                        {t("calendarManagement.holiday", language)}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("calendarManagement.class", language)}
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>
                        {t("calendarManagement.selectClass", language)}
                      </option>
                      <option>Grade 5A</option>
                      <option>Grade 5B</option>
                      <option>Grade 6A</option>
                      <option>All Classes</option>
                      <option>Staff</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("calendarManagement.description", language)}
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder={t(
                      "calendarManagement.descriptionPlaceholder",
                      language
                    )}
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-green-500 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">
                      {t("calendarManagement.recurringEvent", language)}
                    </span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-green-500 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">
                      {t("calendarManagement.sendNotification", language)}
                    </span>
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => setShowEventModal(false)}
                    className="px-4 py-2 text-gray-700 hover:text-gray-900"
                  >
                    {t("calendarManagement.cancel", language)}
                  </button>
                  <button type="submit" className="btn-primary px-4 py-2">
                    {t("calendarManagement.createEvent", language)}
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

export default CalendarManagement;
