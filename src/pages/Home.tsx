import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, MapPin, Calendar, Award, ArrowRight, Heart, Shield, Handshake } from 'lucide-react';
import Usaha from '../components/Umkm';

// Definisi tipe untuk data dawis
interface Dawis {
  id: number;
  name: string;
  families: number;
  coordinator?: string;
}

const Home = () => {
  const achievements = [
    { title: 'Juara 1 Kebersihan', year: '2023', icon: Award },
    { title: 'RT Percontohan', year: '2022', icon: Shield },
    { title: 'Gotong Royong Terbaik', year: '2023', icon: Handshake },
  ];  

  const [totalFamilies, setTotalFamilies] = useState(0);
  const [dawisData, setDawisData] = useState<Dawis[]>([]); // ✅ kasih tipe Dawis[]

  useEffect(() => {
    // Ambil total semua keluarga
    fetch("http://localhost:5000/api/stats/total")
      .then((res) => res.json())
      .then((data) => setTotalFamilies(data.total))
      .catch((err) => console.error(err));

    // Ambil data per dawis
    fetch("http://localhost:5000/api/stats/per-dawis")
      .then((res) => res.json())
      .then((data) => setDawisData(data))
      .catch((err) => console.error("Gagal fetch data per dawis:", err));
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative px-8 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white bg-opacity-20 rounded-full px-4 py-2 mb-6">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">Alam Mutiara</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Selamat Datang di
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                RT 4
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed max-w-3xl mx-auto">
              Membangun komunitas yang harmonis, gotong royong, dan berkelanjutan 
              bersama 5 Dawis yang solid dan berprestasi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dawis-1"
                className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Users className="h-5 w-5" />
                <span>Lihat Dawis</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{totalFamilies}</h3>
              <p className="text-gray-600">Total Keluarga</p>
            </div>
          </div>
          <p className="text-gray-500">Terdistribusi dalam 5 Dawis</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <MapPin className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">5</h3>
              <p className="text-gray-600">Dawis Aktif</p>
            </div>
          </div>
          <p className="text-gray-500">Semua dalam kondisi baik</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Award className="h-8 w-8 text-purple-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">3</h3>
              <p className="text-gray-600">Penghargaan</p>
            </div>
          </div>
          <p className="text-gray-500">Prestasi tahun ini</p>
        </div>
      </section>

      {/* Dawis Cards */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dasa Wisma RT 4
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Lima kelompok Dawis yang aktif dan berprestasi dalam berbagai kegiatan komunitas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dawisData.map((dawis) => (
            <Link
              key={dawis.id}
              to={`/dawis-${dawis.id}`}
              className="group block bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-green-500 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {dawis.name}
                  </h3>
                  <p className="text-gray-600">{dawis.families} Keluarga</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span className="text-gray-700">
                    Koordinator: {dawis.coordinator || "Belum ada"}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-700">Pertemuan Rutin Bulanan</span>
                </div>
              </div>

              <div className="mt-6 flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                <span>Lihat Detail</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Prestasi & Penghargaan
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Berbagai pencapaian yang membanggakan hasil kerja sama seluruh warga RT 4
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 hover:from-blue-100 hover:to-green-100 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-6">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-600 text-lg font-medium">
                  Tahun {achievement.year}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <Usaha />
    </div>
  );
};

export default Home;
