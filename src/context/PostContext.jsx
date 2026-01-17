import { createContext, useState, useContext } from "react";
import toast from "react-hot-toast";

const PostContext = createContext();

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error("usePosts must be used within a PostProvider");
  }
  return context;
};

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Science Fair Project",
      content:
        "Working on my volcano project for the science fair! Can't wait to show everyone. The eruption is going to be amazing! 🌋",
      author: "John Doe",
      authorId: 101,
      status: "published",
      createdAt: "2024-01-15",
      likes: 15,
      comments: 5,
      category: "science",
      approvedBy: "Ms. Johnson",
      approvedAt: "2024-01-15T10:30:00",
      imageUrl:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400",
    },
    {
      id: 2,
      title: "Basketball Practice",
      content:
        "Great practice today with the team! We worked on our defense and made some amazing three-pointers. 🏀",
      author: "Jane Smith",
      authorId: 102,
      status: "pending",
      createdAt: "2024-01-14",
      likes: 0,
      comments: 0,
      category: "sports",
    },
    {
      id: 3,
      title: "Art Class Project",
      content:
        "Just finished my painting of the school garden. I used acrylic paints and it turned out really colorful! 🎨",
      author: "Mike Wilson",
      authorId: 103,
      status: "published",
      createdAt: "2024-01-13",
      likes: 23,
      comments: 8,
      category: "art",
      approvedBy: "Mr. Brown",
      approvedAt: "2024-01-13T14:20:00",
    },
    {
      id: 4,
      title: "Math Competition",
      content:
        "Our team won second place in the regional math competition! So proud of everyone. 📚",
      author: "Sarah Chen",
      authorId: 104,
      status: "published",
      createdAt: "2024-01-12",
      likes: 42,
      comments: 12,
      category: "academics",
      approvedBy: "Ms. Johnson",
      approvedAt: "2024-01-12T09:15:00",
    },
    {
      id: 5,
      title: "Field Trip to Museum",
      content:
        "The museum field trip was amazing! We saw dinosaur fossils and learned about ancient civilizations.",
      author: "Alex Johnson",
      authorId: 105,
      status: "rejected",
      createdAt: "2024-01-11",
      likes: 0,
      comments: 0,
      category: "field_trip",
      rejectionReason: "Contains personal information",
    },
    {
      id: 6,
      title: "Music Concert Practice",
      content:
        "Practicing for the upcoming school concert. Our orchestra sounds better every day! 🎻",
      author: "Emma Davis",
      authorId: 106,
      status: "published",
      createdAt: "2024-01-10",
      likes: 18,
      comments: 3,
      category: "music",
      approvedBy: "Mr. Brown",
      approvedAt: "2024-01-10T16:45:00",
    },
  ]);

  const createPost = (postData) => {
    const newPost = {
      id: Date.now(),
      ...postData,
      author: "Current User",
      authorId: 100,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
      likes: 0,
      comments: 0,
      category: postData.category || "general",
    };
    setPosts([newPost, ...posts]);
    toast.success("Post submitted for approval!");
    return newPost;
  };

  const approvePost = (postId, modifications = null) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: "published",
              ...(modifications && { content: modifications }),
              approvedBy: "Teacher Name",
              approvedAt: new Date().toISOString(),
            }
          : post
      )
    );
    toast.success("Post approved and published!");
  };

  const rejectPost = (postId, reason = "Content violates guidelines") => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: "rejected",
              rejectionReason: reason,
            }
          : post
      )
    );
    toast.error("Post rejected");
  };

  const deletePost = (postId) => {
    setPosts(posts.filter((post) => post.id !== postId));
    toast.success("Post deleted");
  };

  const likePost = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const addComment = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, comments: post.comments + 1 } : post
      )
    );
  };

  const getPostsByStatus = (status) => {
    return posts.filter((post) => post.status === status);
  };

  const getPostsByAuthor = (authorId) => {
    return posts.filter((post) => post.authorId === authorId);
  };

  const getPostsByCategory = (category) => {
    return posts.filter((post) => post.category === category);
  };

  const value = {
    posts,
    pendingPosts: getPostsByStatus("pending"),
    publishedPosts: getPostsByStatus("published"),
    rejectedPosts: getPostsByStatus("rejected"),
    createPost,
    approvePost,
    rejectPost,
    deletePost,
    likePost,
    addComment,
    getPostsByAuthor,
    getPostsByCategory,
    getPostsByStatus,
  };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
};
