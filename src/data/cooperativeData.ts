import { CooperativeProfile, BoardMember, CooperativeStats } from '../types';

export const cooperativeProfile: CooperativeProfile = {
  name: "Koperasi Desa Merah Putih Desa Cipageran",
  tagline: "Bersama membangun ekonomi desa yang mandiri, produktif, dan berkelanjutan.",
  shortDescription: "Koperasi produsen dan jasa terdepan yang menggerakkan potensi pertanian, UMKM, dan kesejahteraan masyarakat Desa Cipageran, Cimahi Utara, Kabupaten Bandung.",
  history: "Koperasi Desa Merah Putih Desa Cipageran didirikan atas prakarsa para tokoh masyarakat, kelompok tani, dan pelaku UMKM lokal pada tahun 2018. Berangkat dari semangat gotong royong untuk mengatasi ketergantungan tengkulak dan akses permodalan yang terbatas, koperasi ini tumbuh menjadi wadah ekonomi kolektif yang menaungi ratusan anggota warga Desa Cipageran.",
  vision: "Menjadi koperasi desa percontohan nasional yang mandiri, berdaya saing tinggi, bertransformasi digital, dan menyejahterakan seluruh anggota serta masyarakat Desa Cipageran.",
  missions: [
    "Mengembangkan usaha simpan pinjam berbasis gotong royong yang adil dan transparan.",
    "Memfasilitasi pemasaran hasil pertanian, perkebunan, dan produk UMKM lokal secara digital dan offline.",
    "Menyediakan sarana produksi pertanian (saprodi) berkualitas dengan harga terjangkau bagi petani.",
    "Meningkatkan kapasitas SDM warga desa melalui pelatihan kewirausahaan dan teknologi digital.",
    "Membangun jaringan kemitraan strategis dengan instansi pemerintah, investor, dan instansi swasta."
  ],
  goals: [
    "Menciptakan kemandirian pangan dan ekonomi warga Desa Cipageran.",
    "Menyerap hasil panen petani lokal dengan harga acuan yang adil dan menguntungkan.",
    "Mengakselerasi digitalisasi pasar produk UMKM desa ke skala nasional.",
    "Meningkatkan pendapatan rata-rata anggota koperasi secara berkelanjutan sebesar 25% pertahun."
  ],
  values: [
    {
      title: "Gotong Royong",
      description: "Mengutamakan kebersamaan dan rasa kekeluargaan dalam seluruh kegiatan ekonomi.",
      icon: "Users"
    },
    {
      title: "Transparansi",
      description: "Pengelolaan keuangan dan operasional yang terbuka serta dapat dipertanggungjawabkan.",
      icon: "ShieldCheck"
    },
    {
      title: "Inovasi Digital",
      description: "Memanfaatkan teknologi informasi terkini untuk efisiensi transaksi dan pemasaran.",
      icon: "Zap"
    },
    {
      title: "Kemandirian",
      description: "Memaksimalkan potensi lokal untuk mewujudkan kesejahteraan mandiri tanpa ketergantungan asing.",
      icon: "Award"
    }
  ],
  legality: {
    ahuNumber: "AHU-0012849.AH.01.26.TAHUN 2018",
    nibNumber: "9120304821092",
    siupNumber: "503/0482/DISKOP-KAB.BDG/2018",
    establishedYear: 2018,
    address: "Jl. Raya Cipageran No. 88, RT 03/RW 07",
    subDistrict: "Desa Cipageran",
    district: "Cimahi Utara / Ciparay",
    regency: "Kabupaten Bandung",
    province: "Jawa Barat"
  },
  timeline: [
    {
      year: "2018",
      title: "Pendirian Koperasi",
      description: "Musyawarah pembentukan koperasi oleh 35 pendiri dari tokoh tani dan UMKM Cipageran."
    },
    {
      year: "2020",
      title: "Pusat Distribusi Sembako & Saprodi",
      description: "Peluncuran unit usaha penyedia bibit unggul, pupuk bersubsidi, dan kebutuhan bahan pokok warga."
    },
    {
      year: "2022",
      title: "Sentra Kemitraan UMKM",
      description: "Peresmian galeri oleh-oleh dan tempat pengemasan higienis olahan pangan lokal."
    },
    {
      year: "2024",
      title: "Digitalisasi & Marketplace Desa",
      description: "Implementasi platform e-katalog dan pencatatan kas digital terintegrasi."
    },
    {
      year: "2026",
      title: "Ekspansi Pasokan Pangan Regional",
      description: "Menjadi pemasok utama komoditas buah, sayur segar, dan olahan makanan untuk wilayah Bandung Raya."
    }
  ]
};

export const boardMembers: BoardMember[] = [
  {
    id: "m1",
    name: "H. Asep Ridwan, S.P.",
    role: "Ketua Koperasi",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    bio: "Praktisi pertanian modern dan penggiat ekonomi kerakyatan dengan pengalaman lebih dari 15 tahun mendampingi petani.",
    phone: "+62 812-3456-7890"
  },
  {
    id: "m2",
    name: "Dra. Hj. Siti Nurjanah",
    role: "Sekretaris",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Pensiunan tata kelola pemerintahan desa yang ahli dalam keadministrasian dan manajemen organisasi publik.",
    phone: "+62 813-9876-5432"
  },
  {
    id: "m3",
    name: "Ir. Bambang Kurniawan",
    role: "Bendahara",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    bio: "Akuntan berpengalaman dan pelaku usaha agroindustri yang fokus pada akuntabilitas keuangan koperasi.",
    phone: "+62 815-1122-3344"
  },
  {
    id: "m4",
    name: "Rudi Hermawan, S.E.",
    role: "Manajer Operasional & Perdagangan",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    bio: "Mantan eksekutif ritel yang kini mendedikasikan ilmunya untuk jaringan distribusi pasar produk UMKM desa.",
    phone: "+62 819-5566-7788"
  }
];

export const cooperativeStats: CooperativeStats = {
  membersCount: 485,
  productsCount: 124,
  smePartnersCount: 88,
  articlesCount: 42,
  activeProgramsCount: 15,
  annualTurnover: "Rp 1,85 Miliar"
};
