import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const TambahSiswa = () => {
  const [kode_siswa, setKodeSiswa] = useState("");
  const [nama_siswa, setNamaSiswa] = useState("");
  const [alamat_siswa, setAlamatSiswa] = useState("");
  const [tgl_siswa, setTglSiswa] = useState("");
  const [jurusan_siswa, setJurusanSiswa] = useState("");

  const navigate = useNavigate();

  // ⬇️ Fungsi simpanSiswa ditaruh di sini, sebelum return
  const simpanSiswa = async (e) => {
    e.preventDefault(); // cegah reload halaman

    await axios.post("http://localhost:8000/siswa", {
      kode_siswa,
      nama_siswa,
      alamat_siswa,
      tgl_siswa,
      jurusan_siswa,
    });

    navigate("/"); // kembali ke halaman utama setelah simpan
  };

  // ⬇️ lalu panggil fungsi di tag form
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={simpanSiswa}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm space-y-4"
      >
        <h2 className="text-lg font-semibold text-gray-700 text-center">Tambah Siswa</h2>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Kode Siswa</label>
          <input
            type="text"
            value={kode_siswa}
            onChange={(e) => setKodeSiswa(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Nama Siswa</label>
          <input
            type="text"
            value={nama_siswa}
            onChange={(e) => setNamaSiswa(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Alamat</label>
          <input
            type="text"
            value={alamat_siswa}
            onChange={(e) => setAlamatSiswa(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Tanggal</label>
          <input
            type="date"
            value={tgl_siswa}
            onChange={(e) => setTglSiswa(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Jurusan</label>
          <input
            type="text"
            value={jurusan_siswa}
            onChange={(e) => setJurusanSiswa(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded mt-3 transition"
        >
          Simpan
        </button>
      </form>
    </div>
  );
};

export default TambahSiswa;
