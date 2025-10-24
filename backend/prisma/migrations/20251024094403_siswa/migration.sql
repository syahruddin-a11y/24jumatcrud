-- CreateTable
CREATE TABLE `datasiswa` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_siswa` VARCHAR(191) NOT NULL,
    `nama_siswa` VARCHAR(191) NOT NULL,
    `alamat_siswa` VARCHAR(191) NOT NULL,
    `tgl_siswa` VARCHAR(191) NOT NULL,
    `jurusan_siswa` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
