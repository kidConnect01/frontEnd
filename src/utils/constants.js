export const USER_ROLES = {
  STUDENT: "student",
  TEACHER: "teacher",
  PARENT: "parent",
};

export const POST_STATUS = {
  PENDING: "pending",
  PUBLISHED: "published",
  REJECTED: "rejected",
};

export const NAVIGATION = {
  STUDENT: [
    { path: "/student", label: "Home", icon: "🏠" },
    { path: "/student/profile", label: "Profile", icon: "👤" },
    { path: "/student/create", label: "Create Post", icon: "✏️" },
    { path: "/student/calendar", label: "Calendar", icon: "📅" },
    { path: "/student/notifications", label: "Notifications", icon: "🔔" },
  ],
  TEACHER: [
    { path: "/teacher", label: "Overview", icon: "📊" },
    { path: "/teacher/moderation", label: "Moderation", icon: "✅" },
    { path: "/teacher/classes", label: "Classes", icon: "👥" },
    { path: "/teacher/announcements", label: "Announcements", icon: "📢" },
    { path: "/teacher/assignments", label: "Assignments", icon: "📝" },
    { path: "/teacher/analytics", label: "Analytics", icon: "📈" },
    { path: "/teacher/calendar", label: "Calendar", icon: "📅" },
  ],
  PARENT: [
    { path: "/parent", label: "Feed", icon: "🏠" },
    { path: "/parent/announcements", label: "Announcements", icon: "📢" },
    { path: "/parent/assignments", label: "Assignments", icon: "📝" },
    { path: "/parent/calendar", label: "Calendar", icon: "📅" },
    { path: "/parent/messages", label: "Messages", icon: "✉️" },
  ],
};
