import React, { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import {
  FaChevronLeft,
  FaChevronRight,
  FaBook,
  FaClipboardList,
  FaUsers,
  FaCalendarAlt,
  FaFileAlt,
} from "react-icons/fa";
import { t } from "../../../utils/i18n";

import { useLanguage } from "../../../context/LanguageContext";

const Calendar = () => {
  const { language } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock events data
  const [events] = useState([
    {
      id: 1,
      title: t("calendar.mathExam", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
      type: "exam",
      color: "bg-red-100 border-red-200",
      icon: <FaFileAlt className="text-red-500" />,
    },
    {
      id: 2,
      title: t("calendar.scienceProject", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 18),
      type: "assignment",
      color: "bg-blue-100 border-blue-200",
      icon: <FaClipboardList className="text-blue-500" />,
    },
    {
      id: 3,
      title: t("calendar.parentMeeting", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 20),
      type: "meeting",
      color: "bg-green-100 border-green-200",
      icon: <FaUsers className="text-green-500" />,
    },
    {
      id: 4,
      title: t("calendar.artClass", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 22),
      type: "class",
      color: "bg-purple-100 border-purple-200",
      icon: <FaBook className="text-purple-500" />,
    },
  ]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getEventsForDate = (date) => {
    return events.filter((event) => isSameDay(event.date, date));
  };

  const dayClasses = (day) => {
    let classes =
      "h-32 p-2 border border-gray-200 hover:bg-gray-50 transition-colors";

    if (!isSameMonth(day, currentDate)) {
      classes += " bg-gray-50 text-gray-400";
    } else if (isToday(day)) {
      classes += " bg-primary-50 border-primary-300";
    } else if (isSameDay(day, selectedDate)) {
      classes += " bg-primary-100 border-primary-400";
    }

    return classes;
  };

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {t("calendar.title", language)}
          </h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={t("calendar.previousMonth", language)}
            >
              <FaChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h3 className="text-xl font-semibold text-gray-700">
              {format(currentDate, "MMMM yyyy")}
            </h3>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={t("calendar.nextMonth", language)}
            >
              <FaChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="text-center font-medium text-gray-500 py-2"
            >
              {t(`calendar.days.${day.toLowerCase()}`, language)}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {daysInMonth.map((day) => {
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={day.toString()}
                className={dayClasses(day)}
                onClick={() => setSelectedDate(day)}
              >
                <div className="flex justify-between items-start">
                  <span
                    className={`font-semibold ${
                      isToday(day) ? "text-primary-600" : "text-gray-700"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                  {isToday(day) && (
                    <span className="text-xs bg-primary-500 text-white px-2 py-0.5 rounded-full">
                      {t("calendar.today", language)}
                    </span>
                  )}
                </div>

                {/* Events for the day */}
                <div className="mt-2 space-y-1 overflow-y-auto max-h-20">
                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs p-1 rounded border ${event.color} truncate flex items-center gap-1`}
                      title={event.title}
                    >
                      {event.icon}
                      <span className="truncate">{event.title}</span>
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-gray-500 pl-1">
                      +{dayEvents.length - 2} {t("calendar.more", language)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Date Events */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {t("calendar.eventsFor", language)}{" "}
          {format(selectedDate, "MMMM d, yyyy")}
        </h3>

        {getEventsForDate(selectedDate).length > 0 ? (
          <div className="space-y-3">
            {getEventsForDate(selectedDate).map((event) => (
              <div
                key={event.id}
                className="flex items-start p-4 rounded-lg border hover:shadow-sm transition-shadow"
              >
                <div className="p-2 rounded-lg bg-white border mr-3">
                  {event.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{event.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {format(event.date, "h:mm a")} •{" "}
                    {t(`calendar.types.${event.type},language`)}
                  </p>
                </div>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  {t("calendar.viewDetails")}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">
            {t("calendar.noEvents", language)}
          </p>
        )}
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {t("calendar.upcomingEvents", language)}
        </h3>
        <div className="space-y-3">
          {events
            .filter((event) => event.date > new Date())
            .sort((a, b) => a.date - b.date)
            .slice(0, 5)
            .map((event) => (
              <div
                key={event.id}
                className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-2 h-10 rounded-full mr-3 ${
                    event.type === "exam"
                      ? "bg-red-500"
                      : event.type === "assignment"
                      ? "bg-blue-500"
                      : event.type === "meeting"
                      ? "bg-green-500"
                      : "bg-purple-500"
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{event.title}</h4>
                  <p className="text-sm text-gray-600">
                    {format(event.date, "MMM d • h:mm a")}
                  </p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.type === "exam"
                      ? "bg-red-100 text-red-800"
                      : event.type === "assignment"
                      ? "bg-blue-100 text-blue-800"
                      : event.type === "meeting"
                      ? "bg-green-100 text-green-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {t(`calendar.types.${event.type}`, language)}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
