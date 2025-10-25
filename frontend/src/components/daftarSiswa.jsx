import React from "react";
import axios from "axios";
import useSWR, { useSWRConfig } from "swr";
import { Link } from "react-router-dom";

const DaftarSiswa = () => {
  const { mutate } = useSWRConfig(); // ✅ sekarang di dalam fungsi

  const fetcher = async () => {
    const response = await axios.get("http://localhost:8000/siswa", {
      headers: { Accept: "application/json" },
    });
    return response.data;
  };

  const { data, error } = useSWR("http://localhost:8000/siswa", fetcher);

  if (error)
    return (
      <div className="flex items-center justify-center h-screen text-red-600">
        Gagal memuat data siswa.
      </div>
    );

  if (!data)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading...
      </div>
    );
////fungsi delet cuy
  const deleteSiswa = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      await axios.delete(`http://localhost:8000/siswa/${id}`);
      mutate("http://localhost:8000/siswa");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Daftar Siswa
        </h1>

        <div className="flex justify-end mb-4">
          <Link
            to="/tambah"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm transition"
          >
            + Tambah Data Siswa
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm text-gray-700">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 border">No</th>
                <th className="px-3 py-2 border">Kode Siswa</th>
                <th className="px-3 py-2 border">Nama</th>
                <th className="px-3 py-2 border">Alamat</th>
                <th className="px-3 py-2 border">Tanggal</th>
                <th className="px-3 py-2 border">Jurusan</th>
                <th className="px-3 py-2 border text-center w-28">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((siswa, idx) => (
                <tr
                  key={siswa.id}
                  className="even:bg-gray-50 hover:bg-gray-100 transition"
                >
                  <td className="px-3 py-2 border text-center">{idx + 1}</td>
                  <td className="px-3 py-2 border">{siswa.kode_siswa}</td>
                  <td className="px-3 py-2 border">{siswa.nama_siswa}</td>
                  <td className="px-3 py-2 border">{siswa.alamat_siswa}</td>
                  <td className="px-3 py-2 border">{siswa.tgl_siswa}</td>
                  <td className="px-3 py-2 border">{siswa.jurusan_siswa}</td>
                  <td className="px-3 py-2 border text-center space-x-2">
                    <Link
                      to={`/edit/${siswa.id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteSiswa(siswa.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-500 text-right mt-3">
          Total siswa: {data.length}
        </p>
      </div>
    </div>
  );
};

export default DaftarSiswa;
