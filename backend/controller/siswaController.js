import { PrismaClient } from "@prisma/client"
const prisma =new PrismaClient() // ini harus jangan lupa 


export const getSiswa = async (req, res) => {
try {
    const reponse= await prisma.datasiswa.findMany()  //ini harus jangan lupa
    res.status(200).json(reponse)
} catch (error) {
    res.status(400).json({message:error.message})
}
}





export const getSiswaById = async (req, res) => {
try {
    const reponse= await prisma.datasiswa.findUnique({
        where:{
            id : Number(req.params.id)
        }
    })
    res.status(200).json(reponse)
} catch (error) {
    res.status(400).json({message:error.message})
}
}
export const createSiswa = async (req, res) => {
    const{kode_siswa,nama_siswa,alamat_siswa,tgl_siswa,jurusan_siswa}=req.body
try {
    const reponse= await prisma.datasiswa.create({
        data:{
            kode_siswa:kode_siswa,
            nama_siswa:nama_siswa,
            alamat_siswa:alamat_siswa,
            tgl_siswa:tgl_siswa,
            jurusan_siswa:jurusan_siswa
        }
    })
    res.status(200).json(reponse)
} catch (error) {
    res.status(400).json({message:error.message})
}
}
export const updateSiswa = async (req, res) => {
      const{kode_siswa,nama_siswa,alamat_siswa,tgl_siswa,jurusan_siswa}=req.body // ini idupin biarjalan
try {
    const reponse= await prisma.datasiswa.update({
        where:{
            id:Number(req.params.id)
        },
        data:{
            kode_siswa:kode_siswa,
            nama_siswa:nama_siswa,
            alamat_siswa:alamat_siswa,
            tgl_siswa:tgl_siswa,
            jurusan_siswa:jurusan_siswa
        }
    })
    res.status(200).json(reponse)
} catch (error) {
    res.status(400).json({message:error.message})
}  
}
export const deleteSiswa = async (req, res) => {
try {
    const reponse= await prisma.datasiswa.delete({ 
        where:{
            id:Number(req.params.id)     // data id doang
        },
      
    })
    res.status(200).json(reponse)
} catch (error) {
    res.status(400).json({message:error.message})
} 
    
}