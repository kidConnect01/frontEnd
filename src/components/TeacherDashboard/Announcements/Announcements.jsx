import { useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import toast from "react-hot-toast";

const Announcements = () => {
  const { language } = useLanguage();
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Science Fair Next Week",
      content:
        "Remember to bring your science fair projects next Monday. The fair will be held in the gym from 9 AM to 3 PM.",
      author: "Ms. Johnson",
      date: "2024-01-10",
      target: "All Students",
      priority: "high",
      read: 24,
      total: 28,
    },
    {
      id: 2,
      title: "Parent-Teacher Meetings",
      content:
        "Parent-teacher meetings are scheduled for next Thursday. Please sign up for a time slot on the school portal.",
      author: "Mr. Brown",
      date: "2024-01-08",
      target: "Parents",
      priority: "medium",
      read: 18,
      total: 24,
    },
    {
      id: 3,
      title: "Library Book Return",
      content:
        "All library books are due by the end of this week. Please return any borrowed books to the library.",
      author: "Mrs. Smith",
      date: "2024-01-05",
      target: "Grade 5A",
      priority: "low",
      read: 22,
      total: 24,
    },
  ]);

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    content: "",
    target: "All Students",
    priority: "medium",
  });
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = () => {
    if (!newAnnouncement.title.trim() || !newAnnouncement.content.trim()) {
      toast.error(
        language === "en"
          ? "Please fill in all fields"
          : "Veuillez remplir tous les champs"
      );
      return;
    }

    const newAnn = {
      id: Date.now(),
      ...newAnnouncement,
      author: "Ms. Johnson",
      date: new Date().toISOString().split("T")[0],
      read: 0,
      total: 28,
    };

    setAnnouncements([newAnn, ...announcements]);
    setNewAnnouncement({
      title: "",
      content: "",
      target: "All Students",
      priority: "medium",
    });
    setIsCreating(false);

    toast.success(
      language === "en" ? "Announcement created!" : "Annonce créée !"
    );
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      high: {
        color: "bg-red-100 text-red-800",
        text: language === "en" ? "High" : "Haute",
      },
      medium: {
        color: "bg-yellow-100 text-yellow-800",
        text: language === "en" ? "Medium" : "Moyenne",
      },
      low: {
        color: "bg-green-100 text-green-800",
        text: language === "en" ? "Low" : "Basse",
      },
    };
    const badge = badges[priority] || badges.medium;
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}
      >
        {badge.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(
      language === "en" ? "en-US" : "fr-FR",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {language === "en" ? "Announcements" : "Annonces"}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {language === "en"
                ? "Create and manage announcements for students and parents"
                : "Créez et gérez des annonces pour les élèves et les parents"}
            </p>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium text-sm sm:text-base"
          >
            + {language === "en" ? "New Announcement" : "Nouvelle annonce"}
          </button>
        </div>
      </div>

      {/* Create Announcement Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                {language === "en"
                  ? "Create New Announcement"
                  : "Créer une nouvelle annonce"}
              </h3>
              <button
                onClick={() => setIsCreating(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === "en" ? "Title" : "Titre"} *
                </label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={(e) =>
                    setNewAnnouncement((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  className="input-field"
                  placeholder={
                    language === "en"
                      ? "Enter announcement title"
                      : "Entrez le titre de l'annonce"
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === "en" ? "Content" : "Contenu"} *
                </label>
                <textarea
                  value={newAnnouncement.content}
                  onChange={(e) =>
                    setNewAnnouncement((prev) => ({
                      ...prev,
                      content: e.target.value,
                    }))
                  }
                  rows="4"
                  className="input-field"
                  placeholder={
                    language === "en"
                      ? "Enter announcement details..."
                      : "Entrez les détails de l'annonce..."
                  }
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === "en" ? "Target Audience" : "Public cible"}
                  </label>
                  <select
                    value={newAnnouncement.target}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        target: e.target.value,
                      }))
                    }
                    className="input-field"
                  >
                    <option value="All Students">
                      {language === "en" ? "All Students" : "Tous les élèves"}
                    </option>
                    <option value="Parents">
                      {language === "en" ? "Parents" : "Parents"}
                    </option>
                    <option value="Grade 5A">Grade 5A</option>
                    <option value="Grade 5B">Grade 5B</option>
                    <option value="Teachers">
                      {language === "en" ? "Teachers" : "Enseignants"}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === "en" ? "Priority" : "Priorité"}
                  </label>
                  <select
                    value={newAnnouncement.priority}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        priority: e.target.value,
                      }))
                    }
                    className="input-field"
                  >
                    <option value="low">
                      {language === "en" ? "Low" : "Basse"}
                    </option>
                    <option value="medium">
                      {language === "en" ? "Medium" : "Moyenne"}
                    </option>
                    <option value="high">
                      {language === "en" ? "High" : "Haute"}
                    </option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setIsCreating(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                  {language === "en" ? "Cancel" : "Annuler"}
                </button>
                <button
                  onClick={handleCreate}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
                >
                  {language === "en"
                    ? "Publish Announcement"
                    : "Publier l'annonce"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                {announcements.length}
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Total Announcements" : "Total annonces"}
              </div>
            </div>
            <div className="text-3xl">📢</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                86%
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en"
                  ? "Average Read Rate"
                  : "Taux de lecture moyen"}
              </div>
            </div>
            <div className="text-3xl">📊</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">
                24
              </div>
              <div className="text-sm sm:text-base text-gray-600">
                {language === "en" ? "Active Today" : "Actifs aujourd'hui"}
              </div>
            </div>
            <div className="text-3xl">👥</div>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900">
            {language === "en" ? "Recent Announcements" : "Annonces récentes"}
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center flex-wrap gap-2 mb-3">
                    {getPriorityBadge(announcement.priority)}
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {announcement.target}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(announcement.date)} •{" "}
                      {language === "en" ? "By" : "Par"} {announcement.author}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    {announcement.title}
                  </h4>
                  <p className="text-gray-600 mb-4">{announcement.content}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">
                      {announcement.read}/{announcement.total}{" "}
                      {language === "en" ? "read" : "lus"}
                    </span>
                    <span className="text-green-600 font-medium">
                      {Math.round(
                        (announcement.read / announcement.total) * 100
                      )}
                      % {language === "en" ? "read rate" : "taux de lecture"}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-200 hover:border-blue-300 rounded-lg transition-colors duration-200 text-sm">
                    {language === "en" ? "Edit" : "Modifier"}
                  </button>
                  <button className="px-4 py-2 text-red-600 hover:text-red-800 border border-red-200 hover:border-red-300 rounded-lg transition-colors duration-200 text-sm">
                    {language === "en" ? "Delete" : "Supprimer"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
