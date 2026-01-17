import React, { useState } from "react";
import {
  FaEnvelope,
  FaPaperPlane,
  FaPaperclip,
  FaSearch,
  FaFilter,
  FaStar,
  FaReply,
  FaTrash,
  FaUserCircle,
  FaClock,
  FaCheck,
  FaCheckDouble,
  FaSort,
} from "react-icons/fa";
import { format, formatDistanceToNow } from "date-fns";
import { t } from "../../../utils/i18n";
import { useLanguage } from "../../../context/LanguageContext";

const TeacherMessages = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("inbox");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock children data
  const children = [
    { id: "child1", name: "Emma Wilson", grade: "Grade 5A" },
    { id: "child2", name: "Noah Wilson", grade: "Grade 6B" },
  ];

  // Mock teachers data
  const teachers = [
    {
      id: "teacher1",
      name: "Ms. Johnson",
      subject: "Mathematics",
      grade: "Grade 5A",
    },
    {
      id: "teacher2",
      name: "Mr. Davis",
      subject: "Science",
      grade: "Grade 5A",
    },
    {
      id: "teacher3",
      name: "Mrs. Wilson",
      subject: "English",
      grade: "Grade 6B",
    },
    {
      id: "teacher4",
      name: "Mr. Thompson",
      subject: "History",
      grade: "Grade 6B",
    },
  ];

  // Mock messages data
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "teacher1",
      receiver: "parent",
      childId: "child1",
      subject: t("parentMessages.mathProgress", language),
      content: t("parentMessages.mathProgressContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false,
      starred: true,
      attachments: 1,
      urgent: true,
    },
    {
      id: 2,
      sender: "teacher2",
      receiver: "parent",
      childId: "child1",
      subject: t("parentMessages.scienceProject", language),
      content: t("parentMessages.scienceProjectContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true,
      starred: false,
      attachments: 2,
      urgent: false,
    },
    {
      id: 3,
      sender: "teacher3",
      receiver: "parent",
      childId: "child2",
      subject: t("parentMessages.essayFeedback", language),
      content: t("parentMessages.essayFeedbackContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      read: true,
      starred: true,
      attachments: 0,
      urgent: false,
    },
    {
      id: 4,
      sender: "parent",
      receiver: "teacher1",
      childId: "child1",
      subject: t("parentMessages.meetingRequest", language),
      content: t("parentMessages.meetingRequestContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
      read: true,
      starred: false,
      attachments: 0,
      urgent: false,
    },
    {
      id: 5,
      sender: "teacher4",
      receiver: "parent",
      childId: "child2",
      subject: t("parentMessages.fieldTripUpdate", language),
      content: t("parentMessages.fieldTripUpdateContent", language),
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
      read: true,
      starred: false,
      attachments: 3,
      urgent: false,
    },
  ]);

  const [newMessage, setNewMessage] = useState({
    to: "",
    childId: "",
    subject: "",
    content: "",
    attachments: [],
  });

  const getTeacherName = (teacherId) => {
    const teacher = teachers.find((t) => t.id === teacherId);
    return teacher ? `${teacher.name} (${teacher.subject})` : "";
  };

  const getChildName = (childId) => {
    const child = children.find((c) => c.id === childId);
    return child?.name || "";
  };

  const getSenderName = (message) => {
    if (message.sender === "parent") {
      return t("parentMessages.you", language);
    }
    return getTeacherName(message.sender);
  };

  const markAsRead = (id) => {
    setMessages(
      messages.map((msg) => (msg.id === id ? { ...msg, read: true } : msg))
    );
  };

  const toggleStar = (id) => {
    setMessages(
      messages.map((msg) =>
        msg.id === id ? { ...msg, starred: !msg.starred } : msg
      )
    );
  };

  const deleteMessage = (id) => {
    setMessages(messages.filter((msg) => msg.id !== id));
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  const sendMessage = () => {
    if (!newMessage.to || !newMessage.subject || !newMessage.content) return;

    const newMsg = {
      id: messages.length + 1,
      sender: "parent",
      receiver: newMessage.to,
      childId: newMessage.childId,
      subject: newMessage.subject,
      content: newMessage.content,
      date: new Date(),
      read: true,
      starred: false,
      attachments: newMessage.attachments.length,
      urgent: false,
    };

    setMessages([newMsg, ...messages]);
    setNewMessage({
      to: "",
      childId: "",
      subject: "",
      content: "",
      attachments: [],
    });
    setShowNewMessage(false);
    setSelectedMessage(newMsg);
  };

  const filteredMessages = messages.filter((message) => {
    if (activeTab === "inbox" && message.receiver !== "parent") return false;
    if (activeTab === "sent" && message.sender !== "parent") return false;
    if (activeTab === "starred" && !message.starred) return false;
    if (activeTab === "urgent" && !message.urgent) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        message.subject.toLowerCase().includes(query) ||
        message.content.toLowerCase().includes(query) ||
        getTeacherName(message.sender).toLowerCase().includes(query)
      );
    }

    return true;
  });

  const unreadCount = messages.filter(
    (msg) => !msg.read && msg.receiver === "parent"
  ).length;
  const starredCount = messages.filter((msg) => msg.starred).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent-100 rounded-lg">
              <FaEnvelope className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {t("parentMessages.title", language)}
              </h2>
              <p className="text-gray-600">
                {unreadCount} {t("parentMessages.unreadMessages", language)}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowNewMessage(true)}
            className="btn-primary flex items-center space-x-2 px-4 py-3"
          >
            <FaPaperPlane className="w-4 h-4" />
            <span>{t("parentMessages.newMessage", language)}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar - Message List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex">
                {["inbox", "sent", "starred", "urgent"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-4 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
                      activeTab === tab
                        ? "border-accent-500 text-accent-600"
                        : "border-transparent text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    {t(`parentMessages.tabs.${tab}`, language)}
                    {tab === "inbox" && unreadCount > 0 && (
                      <span className="ml-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                    {tab === "starred" && starredCount > 0 && (
                      <span className="ml-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                        {starredCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Search and Filter */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("parentMessages.searchMessages", language)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center justify-between mt-3">
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                  <FaFilter className="w-4 h-4" />
                  <span>{t("parentMessages.filter", language)}</span>
                </button>
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800">
                  <FaSort className="w-4 h-4" />
                  <span>{t("parentMessages.sort", language)}</span>
                </button>
              </div>
            </div>

            {/* Messages List */}
            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {filteredMessages.map((message) => {
                const isSelected = selectedMessage?.id === message.id;
                const isUnread = !message.read && message.receiver === "parent";

                return (
                  <div
                    key={message.id}
                    className={`p-4 cursor-pointer transition-colors ${
                      isSelected ? "bg-accent-50" : "hover:bg-gray-50"
                    } ${isUnread ? "bg-blue-50" : ""}`}
                    onClick={() => {
                      setSelectedMessage(message);
                      if (isUnread) markAsRead(message.id);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <FaUserCircle
                          className={`w-6 h-6 ${
                            message.sender === "parent"
                              ? "text-green-500"
                              : "text-blue-500"
                          }`}
                        />
                        <div>
                          <h4
                            className={`font-medium ${
                              isUnread ? "text-gray-900" : "text-gray-700"
                            }`}
                          >
                            {getSenderName(message)}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {getChildName(message.childId)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {message.starred && (
                          <FaStar className="w-4 h-4 text-yellow-500" />
                        )}
                        {message.urgent && (
                          <span className="w-2 h-2 bg-red-500 rounded-full" />
                        )}
                      </div>
                    </div>

                    <h3
                      className={`font-semibold mb-1 truncate ${
                        isUnread ? "text-gray-900" : "text-gray-800"
                      }`}
                    >
                      {message.subject}
                    </h3>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                      {message.content}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-3">
                        <span>
                          {formatDistanceToNow(message.date, {
                            addSuffix: true,
                          })}
                        </span>
                        {message.attachments > 0 && (
                          <span className="flex items-center space-x-1">
                            <FaPaperclip className="w-3 h-3" />
                            <span>{message.attachments}</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        {message.receiver === "parent" ? (
                          message.read ? (
                            <FaCheckDouble className="w-3 h-3 text-green-500" />
                          ) : (
                            <FaCheck className="w-3 h-3 text-gray-400" />
                          )
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredMessages.length === 0 && (
                <div className="text-center py-8">
                  <FaEnvelope className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600">
                    {t("parentMessages.noMessages", language)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main - Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-xl shadow-sm h-full">
              {/* Message Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                      {selectedMessage.subject}
                    </h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <FaUserCircle className="w-4 h-4" />
                        <span>{getSenderName(selectedMessage)}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center space-x-2">
                        <FaClock className="w-4 h-4" />
                        <span>
                          {format(selectedMessage.date, "MMM d, yyyy • h:mm a")}
                        </span>
                      </div>
                      <span>•</span>
                      <span>{getChildName(selectedMessage.childId)}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleStar(selectedMessage.id)}
                      className="p-2 text-gray-500 hover:text-yellow-500 hover:bg-yellow-50 rounded-lg"
                      title={
                        selectedMessage.starred
                          ? t("parentMessages.unstar", language)
                          : t("parentMessages.star", language)
                      }
                    >
                      <FaStar
                        className={`w-4 h-4 ${
                          selectedMessage.starred ? "text-yellow-500" : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => {
                        /* Reply logic */
                      }}
                      className="p-2 text-gray-500 hover:text-accent-600 hover:bg-accent-50 rounded-lg"
                      title={t("parentMessages.reply", language)}
                    >
                      <FaReply className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title={t("parentMessages.delete", language)}
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {selectedMessage.urgent && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-2 text-red-800">
                      <FaClock className="w-4 h-4" />
                      <span className="font-medium">
                        {t("parentMessages.urgentMessage", language)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Message Content */}
              <div className="p-6">
                <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                  {selectedMessage.content}
                </div>

                {/* Attachments */}
                {selectedMessage.attachments > 0 && (
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h4 className="font-medium text-gray-800 mb-4 flex items-center space-x-2">
                      <FaPaperclip className="w-4 h-4" />
                      <span>
                        {selectedMessage.attachments}{" "}
                        {t("parentMessages.attachments", language)}
                      </span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Array.from({ length: selectedMessage.attachments }).map(
                        (_, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                                <FaPaperclip className="w-5 h-5 text-accent-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">
                                  {t("parentMessages.attachment", language)}{" "}
                                  {i + 1}.pdf
                                </p>
                                <p className="text-sm text-gray-600">
                                  {(1.5 + i * 0.5).toFixed(1)} MB
                                </p>
                              </div>
                            </div>
                            <button className="text-accent-600 hover:text-accent-700 text-sm font-medium">
                              {t("parentMessages.download", language)}
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Reply Section */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-800 mb-4">
                    {t("parentMessages.replyToMessage", language)}
                  </h4>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent mb-4"
                    placeholder={t("parentMessages.typeReply", language)}
                  />
                  <div className="flex items-center justify-between">
                    <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                      <FaPaperclip className="w-4 h-4" />
                      <span>{t("parentMessages.attachFile", language)}</span>
                    </button>
                    <div className="flex items-center space-x-3">
                      <button
                        className="px-4 py-2 text-gray-700 hover:text-gray-900"
                        onClick={() => setSelectedMessage(null)}
                      >
                        {t("parentMessages.cancel", language)}
                      </button>
                      <button className="btn-primary px-4 py-2">
                        {t("parentMessages.sendReply", language)}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm h-full flex items-center justify-center p-8">
              <div className="text-center">
                <FaEnvelope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t("parentMessages.selectMessage", language)}
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  {t("parentMessages.selectMessageDesc", language)}
                </p>
                <button
                  onClick={() => setShowNewMessage(true)}
                  className="mt-4 btn-primary flex items-center space-x-2 px-4 py-2 mx-auto"
                >
                  <FaPaperPlane className="w-4 h-4" />
                  <span>{t("parentMessages.composeMessage", language)}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Message Modal */}
      {showNewMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  {t("parentMessages.newMessage", language)}
                </h3>
                <button
                  onClick={() => setShowNewMessage(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("parentMessages.to", language)}
                    </label>
                    <select
                      value={newMessage.to}
                      onChange={(e) =>
                        setNewMessage({ ...newMessage, to: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      required
                    >
                      <option value="">
                        {t("parentMessages.selectTeacher", language)}
                      </option>
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.name} - {teacher.subject} ({teacher.grade})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("parentMessages.regardingChild", language)}
                    </label>
                    <select
                      value={newMessage.childId}
                      onChange={(e) =>
                        setNewMessage({
                          ...newMessage,
                          childId: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      required
                    >
                      <option value="">
                        {t("parentMessages.selectChild", language)}
                      </option>
                      {children.map((child) => (
                        <option key={child.id} value={child.id}>
                          {child.name} ({child.grade})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("parentMessages.subject", language)}
                  </label>
                  <input
                    type="text"
                    value={newMessage.subject}
                    onChange={(e) =>
                      setNewMessage({ ...newMessage, subject: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                    placeholder={t(
                      "parentMessages.subjectPlaceholder",
                      language
                    )}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("parentMessages.message", language)}
                  </label>
                  <textarea
                    rows={6}
                    value={newMessage.content}
                    onChange={(e) =>
                      setNewMessage({ ...newMessage, content: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                    placeholder={t(
                      "parentMessages.messagePlaceholder",
                      language
                    )}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t("parentMessages.attachments", language)}
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                      <FaPaperclip className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-gray-600 mb-2">
                      {t("parentMessages.dragDropFiles", language)}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      {t("parentMessages.fileTypes", language)}
                    </p>
                    <button type="button" className="btn-secondary px-4 py-2">
                      {t("parentMessages.browseFiles", language)}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => setShowNewMessage(false)}
                    className="px-4 py-2 text-gray-700 hover:text-gray-900"
                  >
                    {t("parentMessages.cancel", language)}
                  </button>
                  <button type="submit" className="btn-primary px-4 py-2">
                    {t("parentMessages.sendMessage", language)}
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

export default TeacherMessages;
