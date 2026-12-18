-- =============================================================================
-- TAPIS HIJAU - DLH KOTA BANDAR LAMPUNG
-- Skema Database PostgreSQL (15 Tabel Lengkap sesuai PRD Final)
-- =============================================================================

DROP TABLE IF EXISTS notifikasi CASCADE;
DROP TABLE IF EXISTS kuis CASCADE;
DROP TABLE IF EXISTS konten_edukasi CASCADE;
DROP TABLE IF EXISTS setoran CASCADE;
DROP TABLE IF EXISTS nasabah CASCADE;
DROP TABLE IF EXISTS lokasi_fasilitas CASCADE;
DROP TABLE IF EXISTS bukti_penanganan CASCADE;
DROP TABLE IF EXISTS status_log CASCADE;
DROP TABLE IF EXISTS penugasan CASCADE;
DROP TABLE IF EXISTS laporan CASCADE;
DROP TABLE IF EXISTS jenis_sampah CASCADE;
DROP TABLE IF EXISTS kategori_laporan CASCADE;
DROP TABLE IF EXISTS kecamatan CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- 1. ROLES
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    nama_role VARCHAR(50) NOT NULL UNIQUE
);

-- 2. KECAMATAN
CREATE TABLE kecamatan (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL UNIQUE,
    geojson_batas JSONB,
    skor_lingkungan NUMERIC(5,2) DEFAULT 80.00
);

-- 3. USERS
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    no_hp VARCHAR(20),
    role_id INT NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    kecamatan_id INT REFERENCES kecamatan(id) ON DELETE SET NULL,
    poin INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. KATEGORI LAPORAN
CREATE TABLE kategori_laporan (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    tipe VARCHAR(20) NOT NULL CHECK (tipe IN ('sampah', 'lingkungan')),
    ikon VARCHAR(50),
    warna VARCHAR(20)
);

-- 5. JENIS SAMPAH
CREATE TABLE jenis_sampah (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    harga_per_kg NUMERIC(10,2) NOT NULL,
    poin_per_kg INT NOT NULL
);

-- 6. LAPORAN
CREATE TABLE laporan (
    id SERIAL PRIMARY KEY,
    kode VARCHAR(20) NOT NULL UNIQUE,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kategori_id INT NOT NULL REFERENCES kategori_laporan(id) ON DELETE RESTRICT,
    kecamatan_id INT NOT NULL REFERENCES kecamatan(id) ON DELETE RESTRICT,
    jenis_sampah_id INT REFERENCES jenis_sampah(id) ON DELETE SET NULL,
    volume VARCHAR(50) NOT NULL,
    deskripsi TEXT,
    foto_url TEXT NOT NULL,
    latitude NUMERIC(10,7) NOT NULL,
    longitude NUMERIC(10,7) NOT NULL,
    alamat TEXT NOT NULL,
    prioritas VARCHAR(20) DEFAULT 'Normal' CHECK (prioritas IN ('Rendah', 'Normal', 'Tinggi', 'Darurat')),
    status VARCHAR(30) DEFAULT 'Menunggu Verifikasi' CHECK (
        status IN ('Menunggu Verifikasi', 'Terverifikasi', 'Ditugaskan', 'Dalam Penanganan', 'Kendala', 'Selesai', 'Ditolak')
    ),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. PENUGASAN
CREATE TABLE penugasan (
    id SERIAL PRIMARY KEY,
    laporan_id INT NOT NULL REFERENCES laporan(id) ON DELETE CASCADE,
    petugas_id INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    ditugaskan_oleh INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    tenggat TIMESTAMP WITH TIME ZONE NOT NULL,
    waktu_mulai TIMESTAMP WITH TIME ZONE,
    waktu_selesai TIMESTAMP WITH TIME ZONE,
    catatan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. STATUS_LOG
CREATE TABLE status_log (
    id SERIAL PRIMARY KEY,
    laporan_id INT NOT NULL REFERENCES laporan(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL,
    catatan TEXT,
    foto_url TEXT,
    diubah_oleh INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. BUKTI_PENANGANAN
CREATE TABLE bukti_penanganan (
    id SERIAL PRIMARY KEY,
    penugasan_id INT NOT NULL REFERENCES penugasan(id) ON DELETE CASCADE,
    foto_sebelum TEXT,
    foto_sesudah TEXT,
    catatan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. LOKASI_FASILITAS
CREATE TABLE lokasi_fasilitas (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(150) NOT NULL,
    tipe VARCHAR(30) NOT NULL CHECK (tipe IN ('TPS', 'bank_sampah', 'RTH')),
    kecamatan_id INT NOT NULL REFERENCES kecamatan(id) ON DELETE RESTRICT,
    latitude NUMERIC(10,7) NOT NULL,
    longitude NUMERIC(10,7) NOT NULL,
    keterangan TEXT
);

-- 11. NASABAH
CREATE TABLE nasabah (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    saldo_rupiah NUMERIC(12,2) DEFAULT 0.00,
    total_poin INT DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. SETORAN
CREATE TABLE setoran (
    id SERIAL PRIMARY KEY,
    nasabah_id INT NOT NULL REFERENCES nasabah(id) ON DELETE CASCADE,
    jenis_sampah_id INT NOT NULL REFERENCES jenis_sampah(id) ON DELETE RESTRICT,
    berat_kg NUMERIC(8,2) NOT NULL,
    nilai_rupiah NUMERIC(12,2) NOT NULL,
    poin INT NOT NULL,
    dicatat_oleh INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    tanggal TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 13. KONTEN_EDUKASI
CREATE TABLE konten_edukasi (
    id SERIAL PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    kategori VARCHAR(100) NOT NULL,
    isi TEXT NOT NULL,
    gambar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 14. KUIS
CREATE TABLE kuis (
    id SERIAL PRIMARY KEY,
    konten_id INT NOT NULL REFERENCES konten_edukasi(id) ON DELETE CASCADE,
    pertanyaan TEXT NOT NULL,
    opsi JSONB NOT NULL,
    jawaban_benar INT NOT NULL
);

-- 15. NOTIFIKASI
CREATE TABLE notifikasi (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    judul VARCHAR(150) NOT NULL,
    isi TEXT NOT NULL,
    dibaca BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX idx_laporan_status ON laporan(status);
CREATE INDEX idx_laporan_kecamatan ON laporan(kecamatan_id);
CREATE INDEX idx_laporan_user ON laporan(user_id);
CREATE INDEX idx_penugasan_petugas ON penugasan(petugas_id);
CREATE INDEX idx_status_log_laporan ON status_log(laporan_id);
CREATE INDEX idx_notifikasi_user ON notifikasi(user_id);

