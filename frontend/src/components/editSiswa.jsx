import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditSiswa = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [kode_siswa, setKodeSiswa] = useState("");
  const [nama_siswa, setNamaSiswa] = useState("");
  const [alamat_siswa, setAlamatSiswa] = useState("");
  const [tgl_siswa, setTglSiswa] = useState("");
  const [jurusan_siswa, setJurusanSiswa] = useState("");

  // ⬇️ Ambil data siswa berdasarkan ID saat halaman dibuka
  useEffect(() => {
    const getSiswaById = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/siswa/${id}`);
        setKodeSiswa(response.data.kode_siswa);
        setNamaSiswa(response.data.nama_siswa);
        setAlamatSiswa(response.data.alamat_siswa);
        setTglSiswa(response.data.tgl_siswa);
        setJurusanSiswa(response.data.jurusan_siswa);
      } catch (error) {
        console.error("Gagal mengambil data siswa:", error);
      }
    };

    getSiswaById();
  }, [id]);

  // ⬇️ Fungsi untuk update data siswa
  const updateSiswa = async (e) => {
    e.preventDefault(); // mencegah reload halaman
    try {
      await axios.put(`http://localhost:8000/siswa/${id}`, {
        kode_siswa,
        nama_siswa,
        alamat_siswa,
        tgl_siswa,
        jurusan_siswa,
      });
      alert("Data berhasil diupdate!");
      navigate("/"); // kembali ke halaman utama
    } catch (error) {
      console.error("Gagal mengupdate data siswa:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={updateSiswa}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm space-y-4"
      >
        <h2 className="text-lg font-semibold text-gray-700 text-center">
          Edit Siswa
        </h2>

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
          <label className="text-sm text-gray-600 mb-1">Tanggal Lahir</label>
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
          Update
        </button>
      </form>
    </div>
  );
};

export default EditSiswa;
