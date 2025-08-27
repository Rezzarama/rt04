import React, { useEffect ,useState } from 'react';
import { useRef } from 'react';
import { 
  Plus,
  Edit,
  Save,
  X,
  Building2,
} from 'lucide-react';

interface UMKM {
  id: number;
  nama: string;
  gender: string;
  alamat_ktp: string;
  rt: string;
  alamat_usaha: string;
  bidang_usaha: string;
  no_telp: string;
  foto: string | null; // tambahkan ini
}

function Usaha(){
    const formRef = useRef<HTMLFormElement>(null);
    const [showAddUMKMForm, setShowAddUMKMForm] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [umkmData, setUmkmData] = useState<UMKM[]>([]);
    const [editingUMKM, setEditingUMKM] = useState<any | null>(null);
    const [highlightedUMKMId, setHighlightedUMKMId] = useState<number | null>(null);
    const highlightedRef = useRef<HTMLDivElement | null>(null);
    const [role, setRole] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const requireLoginBefore = (action: () => void) => {
  if (!isLoggedIn) {
    setShowLogin(true); // tampilkan form login
  } else {
    action(); // lanjutkan aksi
  }
};

    const fetchUMKM = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/umkm');
    if (!response.ok) throw new Error("Gagal mengambil data UMKM");
    const data = await response.json();
    setUmkmData(data);
  } catch (error) {
    console.error("Error fetching UMKM:", error);
  }
};

useEffect(() => {
  const saved = localStorage.getItem('token');
  if (saved) {
    setToken(saved);
    setIsLoggedIn(true);
    const payload = JSON.parse(atob(saved.split('.')[1]));
    setRole(payload.role);
  }
}, []);

useEffect(() => {
   fetch('http://localhost:5000/api/umkm')
    .then(res => res.json())
    .then(data => setUmkmData(data))
    .catch(err => console.error(err));
}, []);

 const formatForWhatsApp = (telp: string): string => {
  const cleaned = telp.replace(/[^0-9]/g, '');
  if (cleaned.startsWith('0')) {
    return '62' + cleaned.slice(1); // Ubah 08123 -> 628123
  }
  if (cleaned.startsWith('62')) {
    return cleaned; // Sudah benar
  }
  return '62' + cleaned; // Tambah jika tidak ada
};


  const isAdmin = role === 'admin';


const [newUMKM, setNewUMKM] = useState({
  nama: '',
  gender: '',
  alamat_ktp: '',
  rt: '',
  alamat_usaha: '',
  bidang_usaha: '',
  no_telp: '',
  foto: null as File | null,
});

// api handle umkm
const handleAddUMKM = async (formData: FormData) => {
    const res = await fetch("http://localhost:5000/api/umkm", {
        method: "POST",
        body: formData,
    });
    
    if (!res.ok) throw new Error("Gagal tambah data");
    
    const data = await res.json();
    return data; // ⬅️ penting! ini mengandung { message, id }
};

const handleEditUMKM = async (id: number, formData: FormData) => {
    try {
        const res = await fetch(`http://localhost:5000/api/umkm/${id}`, {
            method: "PUT",
            body: formData,
        });
        if (!res.ok) throw new Error("Gagal edit data");
        
        await fetchUMKM(); // update tampilan
    } catch (err) {
        console.error(err);
    }
};


// Hapus UMKM
const handleDeleteUMKM = async (id: number) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus UMKM ini?')) return;
    
    try {
        const res = await fetch(`http://localhost:5000/api/umkm/${id}`, {
            method: 'DELETE',
        });
        if (!res.ok) throw new Error("Gagal hapus data");
    await fetchUMKM(); // Refresh data
  } catch (error) {
      console.error("Gagal hapus UMKM:", error);
    }
};

return (
    <div className="space-y-6">
      {role === "admin" && (
  <button
    onClick={() => requireLoginBefore(() => setShowAddUMKMForm(true))}
    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors mb-4"
  >
    <Plus className="h-4 w-4" />
    Tambah UMKM
  </button>
)}

     {showAddUMKMForm && (
  <form
    ref={formRef}
   onSubmit={async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("nama", newUMKM.nama);
  formData.append("gender", newUMKM.gender);
  formData.append("alamat_ktp", newUMKM.alamat_ktp);
  formData.append("rt", newUMKM.rt.toString());
  formData.append("alamat_usaha", newUMKM.alamat_usaha);
  formData.append("bidang_usaha", newUMKM.bidang_usaha);
  formData.append("no_telp", newUMKM.no_telp);

  // hanya tambahkan foto jika ada (optional saat edit)
  if (newUMKM.foto) {
    formData.append("foto", newUMKM.foto);
  }

  if (editingUMKM) {
  await handleEditUMKM(editingUMKM.id, formData);
  await fetchUMKM();

  setHighlightedUMKMId(editingUMKM.id); 
  setTimeout(() => {
    highlightedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 300);

  // hapus highlight setelah 2 detik
  setTimeout(() => setHighlightedUMKMId(null), 2000);

  setEditingUMKM(null);
} else {
  const response = await handleAddUMKM(formData);
  await fetchUMKM();

  setHighlightedUMKMId(response.id);
  setTimeout(() => {
    highlightedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 300);

  // hapus highlight setelah 2 detik
  setTimeout(() => setHighlightedUMKMId(null), 2000);
}


  // reset form dan tutup
  setNewUMKM({
    nama: '',
    gender: '',
    alamat_ktp: '',
    rt: '',
    alamat_usaha: '',
    bidang_usaha: '',
    no_telp: '',
    foto: null,
  });
  setShowAddUMKMForm(false);
}}

    className="bg-white p-4 rounded-lg shadow space-y-4 mt-4"
    encType="multipart/form-data"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input
        type="text"
        placeholder="Nama"
        value={newUMKM.nama}
        onChange={(e) => setNewUMKM({ ...newUMKM, nama: e.target.value })}
        className="border px-3 py-2 rounded"
        required
      />
      <select
        value={newUMKM.gender}
        onChange={(e) => setNewUMKM({ ...newUMKM, gender: e.target.value })}
        className="border px-3 py-2 rounded"
        required
      >
        <option value="">Jenis Kelamin</option>
        <option value="L">Laki-laki</option>
        <option value="P">Perempuan</option>
      </select>
      <input
        type="text"
        placeholder="Alamat KTP"
        value={newUMKM.alamat_ktp}
        onChange={(e) => setNewUMKM({ ...newUMKM, alamat_ktp: e.target.value })}
        className="border px-3 py-2 rounded"
        required
      />
      <input
        type="number"
        placeholder="RT"
        value={newUMKM.rt}
        onChange={(e) => setNewUMKM({ ...newUMKM, rt: (e.target.value) })}
        className="border px-3 py-2 rounded"
        required
      />
      <input
        type="text"
        placeholder="Alamat Usaha"
        value={newUMKM.alamat_usaha}
        onChange={(e) => setNewUMKM({ ...newUMKM, alamat_usaha: e.target.value })}
        className="border px-3 py-2 rounded"
        required
      />
      <input
        type="text"
        placeholder="Bidang Usaha"
        value={newUMKM.bidang_usaha}
        onChange={(e) => setNewUMKM({ ...newUMKM, bidang_usaha: e.target.value })}
        className="border px-3 py-2 rounded"
        required
      />
      <input
        type="text"
        placeholder="No. Telp / WA"
        value={newUMKM.no_telp}
        onChange={(e) => setNewUMKM({ ...newUMKM, no_telp: e.target.value })}
        className="border px-3 py-2 rounded"
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setNewUMKM({ ...newUMKM, foto: e.target.files?.[0] || null })
        }
        className="border px-3 py-2 rounded"
      />
    </div>
    <div className="flex gap-2">
      <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded flex items-center gap-1">
        <Save className="h-4 w-4" />
        Simpan
      </button>
      <button
          type="button"
          onClick={() => {
            setShowAddUMKMForm(false);
            setEditingUMKM(null); // reset saat form ditutup
            setNewUMKM({ nama: '', gender: '', alamat_ktp: '', rt: '', alamat_usaha: '', bidang_usaha: '', no_telp: '', foto: null });
          }}
          className="bg-gray-300 hover:bg-gray-500 px-4 py-2 rounded"
        >
        <X className="h-4 w-4" />
      </button>

    </div>
  </form>
)}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden mt-10">
  <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6">
    <div className="flex items-center text-white">
      <Building2 className="h-6 w-6 mr-3" />
      <h3 className="text-xl font-semibold">UMKM RT 04 Alam Mutiara</h3>
    </div>
  </div>
  <div className="p-8">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {umkmData.map((umkm) => (
      <div
        key={umkm.id}
        ref={umkm.id === highlightedUMKMId ? highlightedRef : null}
  className={`text-center p-6 rounded-xl hover:shadow-lg transition-shadow border relative 
    ${umkm.id === highlightedUMKMId ? 'bg-yellow-100 border-yellow-400 shadow-lg' : 'bg-gray-50 border-gray-200'}
  `}
      >
        <div
          className="w-full h-32 bg-cover bg-center rounded-lg mb-4"
          style={{
            backgroundImage: `url(${umkm.foto ? `http://localhost:5000/uploads/${umkm.foto}` : '/logo-01.png'})`,
          }}
        ></div>

        <h4 className="font-semibold text-gray-900 text-lg mb-1">{umkm.nama}</h4>
        <p className="text-sm text-gray-600 mb-1">{umkm.bidang_usaha}</p>
        <p className="text-sm text-gray-500 mb-1">RT {umkm.rt} - {umkm.alamat_usaha}</p>

        {umkm.no_telp && (
          <a
            href={`https://wa.me/${formatForWhatsApp(umkm.no_telp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-md transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.52 3.48A12 12 0 0 0 3.48 20.52L2 24l3.48-1.48A12 12 0 0 0 24 12c0-3.18-1.24-6.17-3.48-8.52zM12 22c-1.85 0-3.63-.49-5.2-1.4l-.37-.2-2.05.87.44-2.23-.23-.38A9.93 9.93 0 0 1 2 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.8-.78-.4c-.3-.15-1.73-.85-2-.95-.27-.1-.47-.15-.67.15s-.77.95-.95 1.15c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.77-1.68-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37 0-.52l-.67-1.6c-.17-.4-.35-.35-.52-.35h-.45c-.15 0-.38.05-.57.25-.2.2-.77.75-.77 1.82 0 1.07.78 2.1.9 2.25.12.15 1.53 2.37 3.72 3.32 2.2.95 2.2.63 2.6.6.4-.03 1.3-.52 1.48-1.02.18-.5.18-.92.12-1.02z" /> {/* potong karena panjang */}
            </svg>
            Chat via WhatsApp
          </a>
        )}

        {isAdmin && (
          <div className="absolute top-2 right-2 flex gap-1">
           <button
  onClick={() => {
    requireLoginBefore(() => {
  setEditingUMKM(umkm); // ini menyimpan data ke state, bukan kirim ke backend
  setNewUMKM({
    nama: umkm.nama,
    gender: umkm.gender,
    alamat_ktp: umkm.alamat_ktp,
    rt: umkm.rt,
    alamat_usaha: umkm.alamat_usaha,
    bidang_usaha: umkm.bidang_usaha,
    no_telp: umkm.no_telp,
    foto: null // file tidak bisa diisi langsung, biarkan user upload ulang jika perlu
  });
  setShowAddUMKMForm(true);
  setTimeout(() => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
});

  }
    
  }
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
>
  <Edit className="h-4 w-4" />
</button>

            <button
              onClick={() => handleDeleteUMKM(umkm.id)}
              className="bg-red-500 hover:bg-red-600 text-white p-1 rounded"
              title="Hapus"
            >
              🗑️
            </button>
          </div>
        )}
      </div>
    ))}
  </div>
</div>

</div>

    </div>
  );

}

export default Usaha