import React from 'react';
import { Users, MapPin, Calendar, Phone, Mail, Award, Heart } from 'lucide-react';
import DawisGallery from '../components/DawisGallery';
import DawisFamilies from '../components/DawisFamilies';

interface User {
  role: string;
  token: string;
  username?: string;
}

interface Dawis2Props {
  user?: User;
}

const Dawis2: React.FC<Dawis2Props> = () => {
  const activities = [
    { date: '12 Jan 2024', activity: 'Pelatihan Memasak Sehat', participants: 18 },
    { date: '26 Jan 2024', activity: 'Senam Sehat Bersama', participants: 28 },
    { date: '08 Feb 2024', activity: 'Workshop Kerajinan Tangan', participants: 16 },
    { date: '22 Feb 2024', activity: 'Lomba Masak Tradisional', participants: 24 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="bg-white bg-opacity-20 p-4 rounded-2xl">
            <Heart className="h-12 w-12" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Dawis 2</h1>
            <p className="text-xl text-green-100 mb-6">
              Dasa Wisma yang berfokus pada kesehatan keluarga dan pemberdayaan perempuan
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coordinator Info */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Heart className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Koordinator Dawis</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Nama</label>
              <p className="text-lg font-semibold text-gray-900">Ibu Maya Sari</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Alamat</label>
              <p className="text-gray-700">Jl. Anggrek No. 11</p>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-green-600" />
              <span className="text-gray-700">+62 813-2345-6789</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-teal-600" />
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
       <DawisFamilies dawisId={2} dawisName="Dawis 2" />

      

      {/* Photo Gallery */}
      <DawisGallery dawisId={2} dawisName="Dawis 2" />
     

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <Calendar className="h-6 w-6 text-green-600" />
          <h3 className="text-2xl font-bold text-gray-900">Kegiatan Terkini</h3>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className="bg-green-100 p-3 rounded-lg">
                <Calendar className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{activity.activity}</h4>
                <p className="text-sm text-gray-600">{activity.date}</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-100 text-teal-800">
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

export default Dawis2;