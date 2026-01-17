import React, { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaUsers,
  FaBook,
  FaBell,
  FaSchool,
  FaHome,
  FaExclamationTriangle,
} from "react-icons/fa";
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
  addDays,
} from "date-fns";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const Calendar = () => {
  const { language } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState("month"); // 'month' or 'week'

  // Mock children data
  const children = [
    {
      id: "child1",
      name: "Emma Wilson",
      grade: "Grade 5A",
      color: "bg-blue-500",
    },
    {
      id: "child2",
      name: "Noah Wilson",
      grade: "Grade 6B",
      color: "bg-green-500",
    },
  ];

  // Mock events data
  const [events] = useState([
    {
      id: 1,
      title: t("parentCalendar.parentTeacher", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
      time: "3:00 PM",
      type: "meeting",
      childId: "child1",
      location: "School Library",
      color: "bg-blue-100 border-blue-200",
      icon: <FaUsers className="w-4 h-4 text-blue-500" />,
    },
    {
      id: 2,
      title: t("parentCalendar.mathTest", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 18),
      time: "10:00 AM",
      type: "exam",
      childId: "child1",
      location: "Room 205",
      color: "bg-red-100 border-red-200",
      icon: <FaBook className="w-4 h-4 text-red-500" />,
    },
    {
      id: 3,
      title: t("parentCalendar.scienceFair", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 22),
      time: "9:00 AM",
      type: "event",
      childId: "all",
      location: "School Gym",
      color: "bg-green-100 border-green-200",
      icon: <FaSchool className="w-4 h-4 text-green-500" />,
    },
    {
      id: 4,
      title: t("parentCalendar.fieldTrip", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 25),
      time: "8:30 AM",
      type: "trip",
      childId: "child2",
      location: "Science Museum",
      color: "bg-purple-100 border-purple-200",
      icon: <FaHome className="w-4 h-4 text-purple-500" />,
    },
    {
      id: 5,
      title: t("parentCalendar.projectDeadline", language),
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 20),
      time: "All day",
      type: "deadline",
      childId: "child1",
      location: "Online",
      color: "bg-yellow-100 border-yellow-200",
      icon: <FaBell className="w-4 h-4 text-yellow-500" />,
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

  const getEventsForWeek = () => {
    const weekStart = startOfMonth(currentDate);
    return Array.from({ length: 7 }, (_, i) => {
      const day = addDays(weekStart, i);
      return {
        day,
        events: getEventsForDate(day),
      };
    });
  };

  const getChildName = (childId) => {
    if (childId === "all") return t("parentCalendar.allChildren", language);
    const child = children.find((c) => c.id === childId);
    return child?.name || "";
  };

  const getEventTypeLabel = (type) => {
    switch (type) {
      case "meeting":
        return t("parentCalendar.meeting", language);
      case "exam":
        return t("parentCalendar.exam", language);
      case "event":
        return t("parentCalendar.event", language);
      case "trip":
        return t("parentCalendar.trip", language);
      case "deadline":
        return t("parentCalendar.deadline", language);
      default:
        return type;
    }
  };

  const dayClasses = (day) => {
    let classes =
      "h-32 p-2 border border-gray-200 hover:bg-gray-50 transition-colors";

    if (!isSameMonth(day, currentDate)) {
      classes += " bg-gray-50 text-gray-400";
    } else if (isToday(day)) {
      classes += " bg-accent-50 border-accent-300";
    } else if (isSameDay(day, selectedDate)) {
      classes += " bg-accent-100 border-accent-400";
    }

    return classes;
  };

  const weekDayClasses = (day) => {
    let classes = "min-h-[120px] p-3 border border-gray-200";

    if (isToday(day)) {
      classes += " bg-accent-50 border-accent-300";
    } else if (isSameDay(day, selectedDate)) {
      classes += " bg-accent-100 border-accent-400";
    }

    return classes;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {t("parentCalendar.title", language)}
            </h2>
            <p className="text-gray-600">
              {t("parentCalendar.subtitle", language)}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView("month")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === "month"
                    ? "bg-white shadow-sm text-gray-800"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {t("parentCalendar.monthView", language)}
              </button>
              <button
                onClick={() => setView("week")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === "week"
                    ? "bg-white shadow-sm text-gray-800"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {t("parentCalendar.weekView", language)}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label={t("parentCalendar.previous", language)}
              >
                <FaChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h3 className="text-xl font-semibold text-gray-700 min-w-[180px] text-center">
                {format(currentDate, "MMMM yyyy")}
              </h3>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label={t("parentCalendar.next", language)}
              >
                <FaChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Children Indicators */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex items-center space-x-4">
          <span className="font-medium text-gray-700">
            {t("parentCalendar.legend", language)}:
          </span>
          {children.map((child) => (
            <div key={child.id} className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${child.color}`} />
              <span className="text-sm text-gray-600">{child.name}</span>
            </div>
          ))}
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-sm text-gray-600">
              {t("parentCalendar.allChildren", language)}
            </span>
          </div>
        </div>
      </div>

      {/* Calendar Views */}
      {view === "month" ? (
        /* Month View */
        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Week Days Header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="text-center font-medium text-gray-500 py-2"
              >
                {t(`parentCalendar.days.${day.toLowerCase()}`, language)}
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
                        isToday(day) ? "text-accent-600" : "text-gray-700"
                      }`}
                    >
                      {format(day, "d")}
                    </span>
                    {isToday(day) && (
                      <span className="text-xs bg-accent-500 text-white px-2 py-0.5 rounded-full">
                        {t("parentCalendar.today", language)}
                      </span>
                    )}
                  </div>

                  {/* Events for the day */}
                  <div className="mt-2 space-y-1 overflow-y-auto max-h-20">
                    {dayEvents.slice(0, 2).map((event) => (
                      <div
                        key={event.id}
                        className={`text-xs p-1 rounded border ${event.color} truncate`}
                        title={event.title}
                      >
                        <div className="truncate font-medium">
                          {event.title}
                        </div>
                        <div className="text-gray-500 text-xs truncate">
                          {event.time} • {getChildName(event.childId)}
                        </div>
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500 pl-1">
                        +{dayEvents.length - 2}{" "}
                        {t("parentCalendar.more", language)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Week View */
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-7 gap-2">
            {getEventsForWeek().map(({ day, events }) => (
              <div key={day.toString()} className={weekDayClasses(day)}>
                <div className="flex flex-col items-center mb-3">
                  <div className="text-sm font-medium text-gray-600">
                    {t(
                      `parentCalendar.days.${format(day, "EEE").toLowerCase()}`,
                      language
                    )}
                  </div>
                  <div
                    className={`text-lg font-bold ${
                      isToday(day) ? "text-accent-600" : "text-gray-800"
                    }`}
                  >
                    {format(day, "d")}
                  </div>
                  {isToday(day) && (
                    <div className="text-xs bg-accent-500 text-white px-2 py-0.5 rounded-full mt-1">
                      {t("parentCalendar.today", language)}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className={`text-xs p-2 rounded ${event.color} border`}
                    >
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="text-gray-500 text-xs truncate">
                        {event.time}
                      </div>
                      <div className="text-gray-500 text-xs truncate">
                        {getChildName(event.childId)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selected Date Events */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">
            {t("parentCalendar.eventsFor", language)}{" "}
            {format(selectedDate, "MMMM d, yyyy")}
          </h3>
          <button className="text-sm text-accent-600 hover:text-accent-700 font-medium">
            {t("parentCalendar.addToPersonal", language)}
          </button>
        </div>

        {getEventsForDate(selectedDate).length > 0 ? (
          <div className="space-y-4">
            {getEventsForDate(selectedDate).map((event) => (
              <div
                key={event.id}
                className="flex items-start p-4 rounded-lg border hover:shadow-sm transition-shadow"
              >
                <div className={`p-3 rounded-lg mr-4 ${event.color}`}>
                  {event.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {event.title}
                      </h4>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <FaCalendarAlt className="w-3 h-3" />
                          <span>{event.time}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FaSchool className="w-3 h-3" />
                          <span>{event.location}</span>
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.childId === "all"
                          ? "bg-purple-100 text-purple-800"
                          : event.childId === "child1"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {getChildName(event.childId)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center space-x-4">
                    <span className="text-sm text-gray-500">
                      {getEventTypeLabel(event.type)}
                    </span>
                    {event.type === "exam" && (
                      <span className="flex items-center space-x-1 text-sm text-red-600">
                        <FaExclamationTriangle className="w-3 h-3" />
                        <span>{t("parentCalendar.important", language)}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FaCalendarAlt className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("parentCalendar.noEvents", language)}
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              {t("parentCalendar.noEventsDesc", language)}
            </p>
          </div>
        )}
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">
            {t("parentCalendar.upcomingEvents", language)}
          </h3>
          <button className="text-sm text-accent-600 hover:text-accent-700 font-medium">
            {t("parentCalendar.viewAll", language)}
          </button>
        </div>

        <div className="space-y-4">
          {events
            .filter((event) => event.date > new Date())
            .sort((a, b) => a.date - b.date)
            .slice(0, 5)
            .map((event) => (
              <div
                key={event.id}
                className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${event.color}`}
                >
                  {event.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{event.title}</h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                    <span>{format(event.date, "MMM d")}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{getChildName(event.childId)}</span>
                  </div>
                </div>
                <button className="text-sm text-accent-600 hover:text-accent-700 font-medium">
                  {t("parentCalendar.remindMe", language)}
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* School Holidays */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          {t("parentCalendar.schoolHolidays", language)}
        </h3>

        <div className="space-y-3">
          {[
            {
              date: "Mar 28",
              title: t("parentCalendar.termEnds", language),
              type: "academic",
            },
            {
              date: "Apr 2-6",
              title: t("parentCalendar.springBreak", language),
              type: "holiday",
            },
            {
              date: "Apr 9",
              title: t("parentCalendar.termBegins", language),
              type: "academic",
            },
            {
              date: "May 20",
              title: t("parentCalendar.professionalDay", language),
              type: "holiday",
            },
          ].map((holiday, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center">
                <div className="w-16 text-center">
                  <div className="font-medium text-gray-800">
                    {holiday.date}
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="font-medium text-gray-800">{holiday.title}</h4>
                  <p className="text-sm text-gray-600">
                    {t(`parentCalendar.holidayTypes.${holiday.type}`, language)}
                  </p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  holiday.type === "holiday"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {holiday.type === "holiday"
                  ? t("parentCalendar.noSchool", language)
                  : t("parentCalendar.schoolDay", language)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
