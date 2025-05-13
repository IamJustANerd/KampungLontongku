import Berita1 from "../../assets/berita/data/berita_1.jpg"
import Berita2 from "../../assets/berita/data/berita_2.png";
import Berita3 from "../../assets/berita/data/berita_3.jpg";
import Berita4 from "../../assets/berita/data/berita_4.jpg";
import Berita5 from "../../assets/aboutUs/lokasi.png";
import Berita6 from "../../assets/berita/data/berita_6.jpg";
import Berita7 from "../../assets/berita/data/berita_7.jpg"
import Sigma from "../../assets/aboutUs/sigma.jpg"

export interface NewsItem {
  id: string; // Add this line
  title: string;
  thumbnail: string;
  author: string;
  authorImg: string;
  date: Date;
  contentText: string[];
  dokumentasi: string[];
  tags: string[];
}
  
export const beritaCardData: NewsItem[] = [
  {
    id: "1",
    title: "LONTONG EXPERIENCE DAY - Lestarikan budaya, Lezatnya Lontong",
    thumbnail: Berita1,
    author: "Nicholas",
    authorImg: Sigma,
    date: new Date(2025, 4, 12),
    contentText: [
      "Pelatihan akan berlangsung sekitar 5 jam pada pagi hari di balai RW 07. Pelatihan ini dirancang untuk memberikan pengalaman langsung dalam pembuatan lontong, mulai dari tahap persiapan bahan, teknik memasak, hingga cara membungkus lontong dengan benar. Kegiatan ini dilakukan secara interaktif dan menyenangkan, sehingga peserta dapat belajar sambil menikmati prosesnya.",
      "Pelatihan akan dilaksanakan bertepatan dengan waktu produksi lontong oleh para produsen setempat, sehingga peserta dapat melihat dan mencoba langsung teknik-teknik yang digunakan. Selain itu, juga akan diadakan sesi dokumentasi untuk membuat video profil yang menggambarkan proses produksi lontong secara autentik.",
    ],
    dokumentasi: [Berita1],
    tags: ["Pelatihan", "Budaya"],
  },
  // {
  //   id: "2",
  //   title: "Kampung Lontongku Dikunjungi Fantastic Four! Ini Kata Mikel",
  //   thumbnail: Berita2,
  //   author: "Mas Sigma",
  //   authorImg: Sigma,
  //   date: new Date(2023, 9, 28),
  //   contentText: [
  //     "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
  //   ],
  //   dokumentasi: ["/path/to/doc3.jpg"],
  //   tags: ["Kunjungan", "Anak-anak"],
  // },
  // {
  //   id: "3",
  //   title: "Workshop Pembuatan Lontong untuk Pemula",
  //   thumbnail: Berita3,
  //   author: "Mas Sigma",
  //   authorImg: Sigma,
  //   date: new Date(2023, 8, 5),
  //   contentText: [
  //     "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
  //   ],
  //   dokumentasi: [
  //     "/path/to/doc4.jpg",
  //     "/path/to/doc5.jpg",
  //     "/path/to/doc6.jpg",
  //   ],
  //   tags: ["Workshop", "Kuliner"],
  // },
  // {
  //   id: "4",
  //   title: "Perayaan Hari Kemerdekaan di Kampung Lontongku",
  //   thumbnail: Berita4,
  //   author: "Mas Sigma",
  //   authorImg: Sigma,
  //   date: new Date(2023, 7, 17),
  //   contentText: [
  //     "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
  //   ],
  //   dokumentasi: ["/path/to/doc7.jpg"],
  //   tags: ["Kemerdekaan", "Acara"],
  // },
  // {
  //   id: "5",
  //   title: "Kunjungan Dinas Pariwisata ke Kampung Lontongku",
  //   thumbnail: Berita5,
  //   author: "Mas Sigma",
  //   authorImg: Sigma,
  //   date: new Date(2023, 6, 22),
  //   contentText: [
  //     "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
  //   ],
  //   dokumentasi: ["/path/to/doc8.jpg", "/path/to/doc9.jpg"],
  //   tags: ["Pariwisata", "Kunjungan"],
  // },
  // {
  //   id: "6",
  //   title: "Peluncuran Produk Lontong Kemasan Baru",
  //   thumbnail: Berita6,
  //   author: "Mas Sigma",
  //   authorImg: Sigma,
  //   date: new Date(2023, 5, 10),
  //   contentText: [
  //     "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
  //   ],
  //   dokumentasi: ["/path/to/doc10.jpg"],
  //   tags: ["Produk", "Kuliner"],
  // },
];