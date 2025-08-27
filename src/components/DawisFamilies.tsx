// src/components/DawisFamilies.tsx
import React, { useEffect, useState, useRef } from "react";
import { Pencil, Trash2, Users } from "lucide-react";
import LoginModal from "../pages/LoginModal";

interface Family {
  id: number;
  dawis_id: number;
  name: string;
  address: string;
  members: number;
}

interface DawisFamiliesProps {
  dawisId: number;
  dawisName: string;
}

const DawisFamilies: React.FC<DawisFamiliesProps> = ({ dawisId, dawisName }) => {
  const [families, setFamilies] = useState<Family[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [members, setMembers] = useState<number>(0);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const canManage = role === "admin" || role === `dawis${dawisId}`;

  const API = "http://localhost:5000";

  // ambil data keluarga
  const fetchFamilies = () => {
    fetch(`${API}/api/families/${dawisId}`)
      .then((res) => res.json())
      .then((data) => setFamilies(data))
      .catch(() => setFamilies([]));
  };

  useEffect(() => {
    fetchFamilies();
  }, [dawisId]);

  const resetForm = () => {
    setName("");
    setAddress("");
    setMembers(0);
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canManage) return;

    const payload = { dawis_id: dawisId, name, address, members };

    const url = editId ? `${API}/api/families/${editId}` : `${API}/api/families`;
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    fetchFamilies();
    resetForm();
  };

  const handleEdit = (family: Family) => {
    setName(family.name);
    setAddress(family.address);
    setMembers(family.members);
    setEditId(family.id);
    setShowForm(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const handleDelete = async (id: number) => {
    if (!canManage) return;
    if (!window.confirm("Yakin ingin menghapus keluarga ini?")) return;

    await fetch(`${API}/api/families/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchFamilies();
  };

  const handleLoginSuccess = (role: string, name: string, token: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("name", name);
    setShowLogin(false);
    window.location.reload();
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 text-green-600" />
        <h3 className="text-2xl font-bold text-gray-900">
          Daftar Keluarga {dawisName}
        </h3>
      </div>

      {/* Tombol Tambah */}
      <button
        onClick={() => {
          if (!token) {
            setShowLogin(true);
            return;
          }
          if (!canManage) return;
          setShowForm((s) => !s);
        }}
        className={`px-4 py-2 rounded-lg transition
          ${
            !token
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : canManage
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
      >
        {showForm ? "Tutup Form" : "Tambah Keluarga"}
      </button>

      {/* Form CRUD */}
      {canManage && showForm && (
        <div ref={formRef}>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-4 border rounded-xl bg-gray-50"
          >
            <input
              type="text"
              placeholder="Nama Kepala Keluarga"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 w-full rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Alamat"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border p-2 w-full rounded-lg"
              required
            />
            <input
              type="number"
              placeholder="Jumlah Anggota"
              value={members}
              onChange={(e) => setMembers(Number(e.target.value))}
              className="border p-2 w-full rounded-lg"
              required
            />
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                {editId ? "Update" : "Tambah"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 rounded-lg border hover:bg-gray-100"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Tabel Data */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-2 font-semibold text-gray-900">No</th>
              <th className="text-left py-4 px-2 font-semibold text-gray-900">
                Nama Kepala Keluarga
              </th>
              <th className="text-left py-4 px-2 font-semibold text-gray-900">Alamat</th>
              <th className="text-left py-4 px-2 font-semibold text-gray-900">
                Jumlah Anggota
              </th>
              {canManage && (
                <th className="text-left py-4 px-2 font-semibold text-gray-900">Aksi</th>
              )}
            </tr>
          </thead>
          <tbody>
            {families.map((family, i) => (
              <tr
                key={family.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-2">{i + 1}</td>
                <td className="py-4 px-2">{family.name}</td>
                <td className="py-4 px-2">{family.address}</td>
                <td className="py-4 px-2">{family.members} orang</td>
                {canManage && (
                  <td className="py-4 px-2 flex gap-2">
                    <button
                      onClick={() => handleEdit(family)}
                      className="p-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white shadow"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(family.id)}
                      className="p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white shadow"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Login */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={handleLoginSuccess}
        />
      )}
    </div>
  );
};

export default DawisFamilies;
