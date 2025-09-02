"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";

const Mynotes = () => {
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUserNotes = async () => {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (!token || !user) {
        setError("No token or user found. Please log in.");
        setIsLoading(false);
        router.push("/auth/login");
        return;
      }

      try {
        const parsedUser = user ? JSON.parse(user) : null;
        if (!parsedUser) {
          setError("User data is invalid.");
          setIsLoading(false);
          return;
        }

        const response = await fetch("http://localhost:8000/api/notes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          setError("Failed to fetch notes.");
          setIsLoading(false);
          return;
        }

        const data = await response.json();
        const userNotes = data.filter((note) => note.user_id === parsedUser.id);
        setNotes(userNotes);
      } catch (err) {
        console.error("Error fetching notes:", err);
        setError("An error occurred while fetching notes.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserNotes();
  }, [router]);

  const handleDelete = async (noteId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("No token found. Please log in.");
      router.push("/auth/login");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8000/api/notes/${noteId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "An error occurred while deleting the note.");
      } else {
        setNotes(notes.filter((note) => note.id !== noteId));
      }
    } catch (err) {
      console.error("Error deleting note:", err);
      setError("An error occurred while deleting the note.");
    }
  };

  const handleEdit = (note) => {
    setNoteToEdit(note);
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("No token found. Please log in.");
      router.push("/auth/login");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8000/api/notes/${noteToEdit.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: noteToEdit.title,
            description: noteToEdit.description,
          }),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "An error occurred while saving the note.");
      } else {
        setNotes(
          notes.map((note) => (note.id === noteToEdit.id ? noteToEdit : note))
        );
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error("Error saving note:", err);
      setError("An error occurred while saving the note.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow container mx-auto px-6 py-8">
        <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-6">
          Your Dashboard
        </h1>

        {isLoading && (
          <p className="text-center text-gray-500">Loading notes...</p>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!isLoading && !error && notes.length === 0 && (
          <p className="text-center text-gray-500">No notes available.</p>
        )}

        {!isLoading && !error && notes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-white shadow-lg rounded-lg overflow-hidden"
              >
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-gray-800">
                    {note.title}
                  </h2>
                  <p className="text-gray-600 mt-2">{note.description}</p>
                  <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                    <span>By: {note.user.name}</span>
                    <span>
                      {new Date(note.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => handleEdit(note)}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Note</h2>

            <label className="block mb-2 text-gray-600">Title</label>
            <input
              type="text"
              value={noteToEdit.title}
              onChange={(e) =>
                setNoteToEdit({ ...noteToEdit, title: e.target.value })
              }
              className="w-full p-3 border rounded mb-4"
            />

            <label className="block mb-2 text-gray-600">Description</label>
            <textarea
              value={noteToEdit.description}
              onChange={(e) =>
                setNoteToEdit({ ...noteToEdit, description: e.target.value })
              }
              className="w-full p-3 border rounded mb-4"
            />

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mynotes;
