import { useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";

const ClassManagement = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("students");

  const students = [
    {
      id: 1,
      name: "John Doe",
      email: "john@school.edu",
      posts: 5,
      lastActive: "Today",
      status: "active",
      avatar: "👨‍🎓",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@school.edu",
      posts: 8,
      lastActive: "Yesterday",
      status: "active",
      avatar: "👩‍🎓",
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike@school.edu",
      posts: 3,
      lastActive: "2 days ago",
      status: "active",
      avatar: "👨‍🎓",
    },
    {
      id: 4,
      name: "Sarah Chen",
      email: "sarah@school.edu",
      posts: 12,
      lastActive: "Today",
      status: "active",
      avatar: "👩‍🎓",
    },
    {
      id: 5,
      name: "Alex Johnson",
      email: "alex@school.edu",
      posts: 0,
      lastActive: "1 week ago",
      status: "inactive",
      avatar: "👨‍🎓",
    },
    {
      id: 6,
      name: "Emma Davis",
      email: "emma@school.edu",
      posts: 7,
      lastActive: "Today",
      status: "active",
      avatar: "👩‍🎓",
    },
  ];

  const classes = [
    {
      id: 1,
      name: "Math 5A",
      code: "MATH-5A-2024",
      students: 24,
      posts: 45,
      teacher: "Ms. Johnson",
    },
    {
      id: 2,
      name: "Science 5B",
      code: "SCI-5B-2024",
      students: 22,
      posts: 38,
      teacher: "Mr. Brown",
    },
    {
      id: 3,
      name: "English 5A",
      code: "ENG-5A-2024",
      students: 25,
      posts: 52,
      teacher: "Mrs. Smith",
    },
    {
      id: 4,
      name: "Art 5C",
      code: "ART-5C-2024",
      students: 20,
      posts: 28,
      teacher: "Ms. Davis",
    },
  ];

  const tabs = [
    {
      id: "students",
      label: language === "en" ? "Students" : "Élèves",
      count: students.length,
    },
    {
      id: "classes",
      label: language === "en" ? "Classes" : "Classes",
      count: classes.length,
    },
    {
      id: "parents",
      label: language === "en" ? "Parents" : "Parents",
      count: 24,
    },
  ];

  const getStatusBadge = (status) => {
    if (status === "active") {
      return (
        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
          {language === "en" ? "Active" : "Actif"}
        </span>
      );
    }
    return (
      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
        {language === "en" ? "Inactive" : "Inactif"}
      </span>
    );
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {language === "en" ? "Class Management" : "Gestion des classes"}
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          {language === "en"
            ? "Manage your students, classes, and parent connections in one place."
            : "Gérez vos élèves, classes et connexions avec les parents en un seul endroit."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                {students.length}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Total Students" : "Total élèves"}
              </div>
            </div>
            <div className="text-3xl">👨‍🎓</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                {classes.length}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Classes" : "Classes"}
              </div>
            </div>
            <div className="text-3xl">👥</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">
                85%
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Active Rate" : "Taux d'activité"}
              </div>
            </div>
            <div className="text-3xl">📊</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 overflow-hidden">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-4 text-center font-medium transition-colors duration-200 text-sm sm:text-base ${
                activeTab === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tab.count}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === "students" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  {language === "en" ? "Student Roster" : "Liste des élèves"}
                </h3>
                <p className="text-sm text-gray-600">
                  {language === "en"
                    ? "Manage and monitor student activity"
                    : "Gérez et surveillez l'activité des élèves"}
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                  {language === "en" ? "Add Student" : "Ajouter un élève"}
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                  {language === "en" ? "Export" : "Exporter"}
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === "en" ? "Student" : "Élève"}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === "en" ? "Posts" : "Publications"}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === "en" ? "Last Active" : "Dernière activité"}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === "en" ? "Status" : "Statut"}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {language === "en" ? "Actions" : "Actions"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-lg">{student.avatar}</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {student.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {student.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {student.posts}
                      </div>
                      <div className="text-xs text-gray-500">
                        {language === "en" ? "posts" : "publications"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {student.lastActive}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(student.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          {language === "en" ? "View" : "Voir"}
                        </button>
                        <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                          {language === "en" ? "Message" : "Message"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "classes" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {cls.name}
                  </h3>
                  <p className="text-sm text-gray-600">Code: {cls.code}</p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  {cls.students} {language === "en" ? "students" : "élèves"}
                </span>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {language === "en" ? "Teacher:" : "Enseignant :"}
                  </span>
                  <span className="font-medium">{cls.teacher}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {language === "en"
                      ? "Total Posts:"
                      : "Total publications :"}
                  </span>
                  <span className="font-medium">{cls.posts}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {language === "en" ? "Engagement:" : "Engagement :"}
                  </span>
                  <span className="font-medium text-green-600">92%</span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                  {language === "en" ? "Manage" : "Gérer"}
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                  {language === "en" ? "View Posts" : "Voir publications"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Class Card */}
      <div className="mt-6">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-dashed border-blue-200 rounded-xl p-8 text-center">
          <div className="text-4xl mb-4">➕</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {language === "en"
              ? "Create New Class"
              : "Créer une nouvelle classe"}
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            {language === "en"
              ? "Set up a new class and invite students to join"
              : "Configurez une nouvelle classe et invitez les élèves à rejoindre"}
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
            {language === "en" ? "Create Class" : "Créer une classe"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassManagement;
