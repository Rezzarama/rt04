import React from 'react';
import { Users, MapPin, Calendar, Phone, Mail, Award, BookOpen } from 'lucide-react';
import DawisFamilies from '../components/DawisFamilies';
import DawisGallery from '../components/DawisGallery';

const Dawis3 = () => {
  const activities = [
    { date: '18 Jan 2024', activity: 'Bimbingan Belajar Anak', participants: 22 },
    { date: '30 Jan 2024', activity: 'Perpustakaan Keliling', participants: 35 },
    { date: '14 Feb 2024', activity: 'Lomba Karya Tulis', participants: 12 },
    { date: '28 Feb 2024', activity: 'Workshop Literasi Digital', participants: 18 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-8 md:p-12 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="bg-white bg-opacity-20 p-4 rounded-2xl">
            <BookOpen className="h-12 w-12" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Dawis 3</h1>
            <p className="text-xl text-orange-100 mb-6">
              Dasa Wisma yang mengutamakan pendidikan dan pengembangan literasi masyarakat
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coordinator Info */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Koordinator Dawis</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Nama</label>
              <p className="text-lg font-semibold text-gray-900">Ibu Rina Kusuma</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Alamat</label>
              <p className="text-gray-700">Jl. Flamboyan No. 12</p>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-orange-600" />
              <span className="text-gray-700">+62 814-3456-7890</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">Periode: 2023-2025</span>
            </div>
          </div>
        </div>

         {/* Visi & Misi */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Visi & Misi</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-blue-600 mb-3">Visi</h4>
              <p className="text-gray-700 leading-relaxed">
                Mewujudkan Dawis 1 yang bersih, sehat, dan harmonis dengan semangat gotong royong 
                yang tinggi serta peduli terhadap kesejahteraan bersama.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-green-600 mb-3">Misi</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mengadakan kegiatan kebersihan lingkungan secara rutin</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Menyelenggarakan posyandu dan penyuluhan kesehatan</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mempererat silaturahmi melalui arisan dan kegiatan sosial</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Memberdayakan ekonomi keluarga melalui program keterampilan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Daftar Keluarga */}
      <DawisFamilies dawisId={3} dawisName="Dawis 3" />

      {/* ✅ Galeri */}
      <DawisGallery dawisId={3} dawisName="Dawis 3" />

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Calendar className="h-6 w-6 text-orange-600" />
          <h3 className="text-2xl font-bold text-gray-900">Kegiatan Terkini</h3>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className="bg-orange-100 p-3 rounded-lg">
                <BookOpen className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{activity.activity}</h4>
                <p className="text-sm text-gray-600">{activity.date}</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                  {activity.participants} peserta
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dawis3;