import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../../../context/PostContext";
import { useLanguage } from "../../../context/LanguageContext";
import { t } from "../../../utils/i18n";
import toast from "react-hot-toast";

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "general",
    attachments: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createPost } = usePosts();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const categories = [
    {
      value: "general",
      label: language === "en" ? "General" : "Général",
      icon: "📝",
    },
    {
      value: "science",
      label: language === "en" ? "Science" : "Science",
      icon: "🔬",
    },
    {
      value: "sports",
      label: language === "en" ? "Sports" : "Sports",
      icon: "⚽",
    },
    { value: "art", label: language === "en" ? "Art" : "Art", icon: "🎨" },
    {
      value: "music",
      label: language === "en" ? "Music" : "Musique",
      icon: "🎵",
    },
    {
      value: "academics",
      label: language === "en" ? "Academics" : "Académique",
      icon: "📚",
    },
    {
      value: "field_trip",
      label: language === "en" ? "Field Trip" : "Sortie",
      icon: "🚌",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...files],
    }));
  };

  const removeAttachment = (index) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!formData.title.trim() || !formData.content.trim()) {
        toast.error(
          language === "en"
            ? "Please fill in title and content"
            : "Veuillez remplir le titre et le contenu"
        );
        return;
      }

      createPost(formData);

      toast.success(
        language === "en"
          ? "Post submitted for teacher approval!"
          : "Publication soumise pour approbation par l'enseignant !"
      );

      setFormData({
        title: "",
        content: "",
        category: "general",
        attachments: [],
      });

      setTimeout(() => {
        navigate("/student");
      }, 1500);
    } catch (error) {
      toast.error(
        language === "en"
          ? "Failed to create post"
          : "Échec de la création de la publication"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const characterCount = formData.content.length;
  const maxCharacters = 500;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {language === "en"
            ? "Create New Post"
            : "Créer une Nouvelle Publication"}
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          {language === "en"
            ? "Share your achievements, thoughts, or school activities. All posts are reviewed by teachers before publishing."
            : "Partagez vos réalisations, pensées ou activités scolaires. Toutes les publications sont examinées par les enseignants avant publication."}
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === "en" ? "Post Title" : "Titre de la publication"} *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-field text-sm sm:text-base"
              placeholder={
                language === "en"
                  ? 'e.g., "Science Fair Project"'
                  : 'ex: "Projet de foire scientifique"'
              }
              maxLength={100}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.title.length}/100{" "}
              {language === "en" ? "characters" : "caractères"}
            </p>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === "en" ? "Category" : "Catégorie"}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, category: cat.value }))
                  }
                  className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 transition-all duration-200 ${
                    formData.category === cat.value
                      ? "border-primary-500 bg-primary-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-xl sm:text-2xl mb-1 sm:mb-2">
                    {cat.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-center">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === "en" ? "Content" : "Contenu"} *
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="4"
              className="input-field text-sm sm:text-base resize-none"
              placeholder={
                language === "en"
                  ? "Share your thoughts, achievements, or school activities..."
                  : "Partagez vos pensées, réalisations ou activités scolaires..."
              }
              maxLength={maxCharacters}
              required
            />
            <div className="flex flex-col sm:flex-row justify-between mt-1 gap-1 sm:gap-0">
              <p className="text-xs text-gray-500">
                {language === "en"
                  ? "Posts are reviewed by teachers before publishing"
                  : "Les publications sont examinées par les enseignants avant publication"}
              </p>
              <p
                className={`text-xs ${
                  characterCount > maxCharacters - 50
                    ? characterCount >= maxCharacters
                      ? "text-red-600"
                      : "text-yellow-600"
                    : "text-gray-500"
                }`}
              >
                {characterCount}/{maxCharacters}
              </p>
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {language === "en" ? "Attachments" : "Pièces jointes"}
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center hover:border-gray-400 transition-colors duration-200">
              <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📎</div>
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
                {language === "en"
                  ? "Drag & drop images or click to browse"
                  : "Glissez-déposez des images ou cliquez pour parcourir"}
              </p>
              <label className="btn-secondary cursor-pointer inline-block text-sm sm:text-base px-4 py-2">
                <span>
                  {language === "en" ? "Choose Files" : "Choisir des fichiers"}
                </span>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx"
                />
              </label>
              <p className="text-xs text-gray-500 mt-2 sm:mt-3">
                {language === "en"
                  ? "Max 5 files, 10MB each"
                  : "Max 5 fichiers, 10MB chacun"}
              </p>
            </div>

            {/* File List */}
            {formData.attachments.length > 0 && (
              <div className="mt-3 sm:mt-4 space-y-2">
                {formData.attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 p-2 sm:p-3 rounded-lg"
                  >
                    <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                      <span className="text-lg sm:text-xl">📄</span>
                      <div className="min-w-0">
                        <p className="font-medium text-xs sm:text-sm truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="text-red-500 hover:text-red-700 text-lg flex-shrink-0 ml-2"
                      aria-label="Remove file"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg sm:rounded-xl p-3 sm:p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center text-sm sm:text-base">
              <span className="mr-2">ℹ️</span>
              {language === "en"
                ? "Posting Guidelines"
                : "Consignes de publication"}
            </h4>
            <ul className="text-xs sm:text-sm text-blue-700 space-y-1 list-disc pl-4 sm:pl-5">
              <li>
                {language === "en"
                  ? "Be respectful and positive"
                  : "Soyez respectueux et positif"}
              </li>
              <li>
                {language === "en"
                  ? "No personal information"
                  : "Pas d'informations personnelles"}
              </li>
              <li>
                {language === "en"
                  ? "Posts will be reviewed by teachers"
                  : "Les publications seront examinées par les enseignants"}
              </li>
              <li>
                {language === "en"
                  ? "Allow 24 hours for approval"
                  : "Prévoir 24 heures pour l'approbation"}
              </li>
            </ul>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/student")}
              className="btn-secondary flex-1 text-sm sm:text-base py-2 sm:py-3"
            >
              {t("common.cancel", language)}
            </button>
            <button
              type="submit"
              disabled={
                isSubmitting ||
                !formData.title.trim() ||
                !formData.content.trim()
              }
              className="btn-primary flex-1 text-sm sm:text-base py-2 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                  {language === "en" ? "Submitting..." : "Soumission..."}
                </span>
              ) : language === "en" ? (
                "Submit for Approval"
              ) : (
                "Soumettre pour approbation"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
