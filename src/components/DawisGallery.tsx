import React, { useEffect, useState, useRef } from "react";
import { Heart, Pencil, Trash2, X, ChevronLeft, ChevronRight } from "lucide-react";
import LoginModal from "../pages/LoginModal";

interface Photo {
  id: number;
  title: string;
  description: string;
  image_url: string;
}

interface DawisGalleryProps {
  dawisId: number;
  dawisName: string;
}

const DawisGallery: React.FC<DawisGalleryProps> = ({ dawisId, dawisName }) => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [cacheBust, setCacheBust] = useState<number>(Date.now());
  const [previewIndex, setPreviewIndex] = useState<number | null>(null); // 🔥 untuk modal slideshow

  const formRef = useRef<HTMLDivElement>(null);

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const canManage = role === "admin" || role === `dawis${dawisId}`;

  const API = "http://localhost:5000";

  const fetchPhotos = () => {
    fetch(`${API}/api/photos/${dawisId}`)
      .then((res) => res.json())
      .then((data) => setPhotos(data))
      .catch(() => setPhotos([]));
  };

  useEffect(() => {
    fetchPhotos();
  }, [dawisId]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setImage(null);
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canManage) return;

    const formData = new FormData();
    formData.append("dawis_id", String(dawisId));
    formData.append("title", title);
    formData.append("description", description);
    if (image) formData.append("image", image);

    const url = editId ? `${API}/api/photos/${editId}` : `${API}/api/photos`;
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    fetchPhotos();
    setCacheBust(Date.now());
    resetForm();
  };

  const handleEdit = (photo: Photo) => {
    setTitle(photo.title);
    setDescription(photo.description);
    setImage(null);
    setEditId(photo.id);
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const handleDelete = async (id: number) => {
    if (!canManage) return;
    if (!window.confirm("Yakin ingin menghapus foto ini?")) return;

    await fetch(`${API}/api/photos/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchPhotos();
    setCacheBust(Date.now());
  };

  const handleLoginSuccess = (role: string, name: string, token: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("name", name);
    setShowLogin(false);
    window.location.reload();
  };

  // fungsi navigasi modal
  const handlePrev = () => {
    if (previewIndex === null) return;
    setPreviewIndex((previewIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (previewIndex === null) return;
    setPreviewIndex((previewIndex + 1) % photos.length);
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <Heart className="h-6 w-6 text-green-600" />
        <h3 className="text-2xl font-bold text-gray-900">
          Galeri Kegiatan {dawisName}
        </h3>
      </div>
      
      {/* Tombol Tambah Foto */}
        <button
          onClick={() => {
            if (!token) {
              setShowLogin(true); // 🔥 belum login → munculkan modal login
              return;
            }
            if (!canManage) {
              return; // role salah → tidak bisa CRUD
            }
            setShowForm((s) => !s); // role benar → toggle form
          }}
          className={`px-4 py-2 rounded-lg mb-4 transition
            ${
              !token
                ? "bg-blue-600 hover:bg-blue-700 text-white" // 🔥 belum login tetap aktif
                : canManage
                ? "bg-blue-600 hover:bg-blue-700 text-white" // login + role sesuai
                : "bg-gray-300 text-gray-500 cursor-not-allowed" // login + role salah
            }`}
        >
          {showForm ? "Tutup Form" : "Tambah Foto"}
        </button>


      {/* Form Upload */}
      {canManage && showForm && (
        <div ref={formRef}>
          <form className="space-y-4 p-4 border rounded-xl bg-gray-50" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Judul foto"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 w-full rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Deskripsi"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 w-full rounded-lg"
            />
            <input
              type="file"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="border p-2 w-full rounded-lg"
            />
            <div className="flex gap-3">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                {editId ? "Update Foto" : "Tambah Foto"}
              </button>
              {editId && (
                <button type="button" onClick={resetForm} className="px-4 py-2 rounded-lg border hover:bg-gray-100">
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Galeri Foto */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => setPreviewIndex(index)} // 🔥 buka modal slideshow
          >
            {canManage && (
              <div
                className="absolute top-3 right-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => handleEdit(photo)}
                  className="p-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white shadow"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(photo.id)}
                  className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}

            <img
              src={`${API}${photo.image_url}?v=${cacheBust}`}
              alt={photo.title}
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">{photo.title}</h4>
                <p className="text-sm text-gray-200">{photo.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Preview Slideshow */}
      {previewIndex !== null && photos[previewIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 bg-white/80 rounded-full p-2 hover:bg-white shadow"
              onClick={() => setPreviewIndex(null)}
            >
              <X className="h-6 w-6 text-black" />
            </button>

            <img
                src={`${API}${photos[previewIndex].image_url}?v=${cacheBust}`}
                alt={photos[previewIndex].title}
                className="w-auto h-auto max-h-[80vh] rounded-lg shadow-lg"
            />

            <div className="mt-3 text-center text-white">
              <h4 className="text-xl font-semibold">{photos[previewIndex].title}</h4>
              <p className="text-gray-200">{photos[previewIndex].description}</p>
            </div>

            {/* Tombol navigasi kiri/kanan */}
            <button
              onClick={handlePrev}
              className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black p-3 rounded-full shadow"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-black p-3 rounded-full shadow"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}

      {/* Modal Login */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={handleLoginSuccess} />}
    </div>
  );
};

export default DawisGallery;
