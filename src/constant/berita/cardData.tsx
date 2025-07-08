import Berita1a from "../../assets/berita/data/berita_1_a.jpg";
import Berita1b from "../../assets/berita/data/berita_1_b.jpg";
import Berita1c from "../../assets/berita/data/berita_1_c.jpg";
import Berita1d from "../../assets/berita/data/berita_1_d.jpg";
import Berita1e from "../../assets/berita/data/berita_1_e.jpg";
import Berita1f from "../../assets/berita/data/berita_1_f.jpg";
import Berita1g from "../../assets/berita/data/berita_1_g.jpg";
import Berita1h from "../../assets/berita/data/berita_1_h.jpg";

import Berita2a from "../../assets/berita/data/berita_2_a.jpg";
import Berita2b from "../../assets/berita/data/berita_2_b.jpg";
import Berita2c from "../../assets/berita/data/berita_2_c.jpg";
import Berita2d from "../../assets/berita/data/berita_2_d.jpg";
import Berita2e from "../../assets/berita/data/berita_2_e.jpg";
import Berita2f from "../../assets/berita/data/berita_2_f.jpg";
import Berita2g from "../../assets/berita/data/berita_2_g.jpg";
import Berita2h from "../../assets/berita/data/berita_2_h.jpg";
import Berita2i from "../../assets/berita/data/berita_2_i.jpg";
import Berita2j from "../../assets/berita/data/berita_2_j.jpg";

import Berita3a from "../../assets/berita/data/berita_3_a.jpg";
import Berita3b from "../../assets/berita/data/berita_3_b.jpg";
import Berita3c from "../../assets/berita/data/berita_3_c.jpg";
import Berita3d from "../../assets/berita/data/berita_3_d.jpg";
import Berita3e from "../../assets/berita/data/berita_3_e.jpg";

import Berita4a from "../../assets/berita/data/berita_4_a.jpg";
import Berita4b from "../../assets/berita/data/berita_4_b.jpg";
import Berita4c from "../../assets/berita/data/berita_4_c.jpg";
import Berita4d from "../../assets/berita/data/berita_4_d.jpg";
import Berita4e from "../../assets/berita/data/berita_4_e.jpg";
import Berita4f from "../../assets/berita/data/berita_4_f.jpg";
import Berita4g from "../../assets/berita/data/berita_4_g.jpg";
import Berita4h from "../../assets/berita/data/berita_4_h.jpg";
import Berita4i from "../../assets/berita/data/berita_4_i.jpg";
import Berita4j from "../../assets/berita/data/berita_4_j.jpg";
import Berita4k from "../../assets/berita/data/berita_4_k.jpg";
import Berita4l from "../../assets/berita/data/berita_4_l.jpg";
import Berita4m from "../../assets/berita/data/berita_4_m.jpg";
import Berita4n from "../../assets/berita/data/berita_4_n.jpg";
import Berita4o from "../../assets/berita/data/berita_4_o.jpg";
import Berita4p from "../../assets/berita/data/berita_4_p.jpg";
import Berita4q from "../../assets/berita/data/berita_4_q.jpg";
import Berita4r from "../../assets/berita/data/berita_4_r.jpg";
import Berita4s from "../../assets/berita/data/berita_4_s.jpg";
import Berita4t from "../../assets/berita/data/berita_4_t.jpg";
import Berita4u from "../../assets/berita/data/berita_4_u.jpg";

import Sigma from "../../assets/aboutUs/sigma.png";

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
    id: "lontong-level-up",
    title:
      "LONTONG LEVEL UP: DIGITALISASI & INOVASI - MEMBAWA BUDAYA LONTONG KE ERA DIGITAL",
    thumbnail: Berita2b,
    author: "Yudistira",
    authorImg: Sigma,
    date: new Date(2025, 4, 1),
    contentText: [
      "Pada hari Kamis, 1 Mei 2025, RW 07 bekerja sama dengan Tim Yudistira — para penerima beasiswa Bakti BCA — menyelenggarakan pelatihan bertema digitalisasi tradisi kuliner lokal yang bertempat di balai RW setempat. Kegiatan ini merupakan bagian dari upaya pemberdayaan masyarakat agar mampu beradaptasi dengan era digital, khususnya dalam mempromosikan dan mengembangkan usaha berbasis tradisi. Pelatihan ini terbuka untuk seluruh kalangan, namun mayoritas peserta berasal dari pemuda-pemudi karang taruna dan para produsen lontong yang aktif di Kampung Lontongku.",
      "Pelatihan ini terbagi ke dalam tiga topik utama yang relevan dengan kebutuhan pelaku usaha mikro saat ini, yaitu branding media sosial, branding produk, dan pemanfaatan WhatsApp Business. Materi pertama tentang branding media sosial dibawakan oleh Hafiyyuddin Ahmad, mahasiswa Sistem Informasi ITS yang memiliki sertifikasi BNSP di bidang Digital Marketing. Materi kedua tentang strategi branding produk disampaikan oleh Anastasya Ramadhania Afandi, mahasiswi Teknik Elektro ITS yang berpengalaman dalam kegiatan sponsorship, termasuk di acara Thrones2K21. Sementara itu, materi terakhir tentang WhatsApp Business disampaikan oleh Nawang Adita Jayanti, mahasiswi Teknik Elektro ITS yang aktif di bidang kewirausahaan dalam organisasi HIMATEKTRO ITS.",
      "Pada sesi branding media sosial, peserta diperkenalkan dengan pentingnya membangun citra produk secara online, terutama melalui platform-platform digital yang kini menjadi bagian dari kehidupan sehari-hari. Dalam sesi branding produk, peserta mendapatkan berbagai tips untuk menjadikan produk mereka lebih menonjol dan kompetitif di pasar, baik dari segi kemasan, narasi produk, maupun positioning. Terakhir, sesi WhatsApp Business memberikan pemahaman teknis tentang pembuatan akun bisnis di platform tersebut, sekaligus menjelaskan bagaimana fitur-fiturnya dapat digunakan untuk memperluas jangkauan pasar secara efektif dan efisien.",
      "Seluruh sesi pelatihan disambut dengan antusiasme tinggi dari para peserta. Hal ini terlihat dari peningkatan hasil post-test yang menunjukkan pemahaman mereka setelah mengikuti materi, dibandingkan dengan nilai pre-test sebelumnya. Selain itu, panitia juga mengadakan tantangan menarik berupa simulasi promosi produk melalui media sosial. Para peserta dibagi menjadi dua tim dan diminta untuk membuat konten video promosi. Dengan penuh semangat, mereka berhasil menciptakan karya-karya kreatif yang mencerminkan pemahaman mereka terhadap materi pelatihan.",
      "Melalui pelatihan ini, diharapkan masyarakat RW 07 dan seluruh warga Kampung Lontongku dapat memperoleh wawasan yang lebih luas mengenai pentingnya digitalisasi dalam memajukan produk lokal. Tradisi membuat lontong, yang telah menjadi bagian dari identitas budaya kampung ini, kini tidak hanya dilestarikan secara turun-temurun, tetapi juga diangkat ke ranah digital agar semakin dikenal oleh masyarakat luas. Dengan demikian, lontong tidak hanya dipandang sebagai makanan pokok, tetapi juga sebagai bagian dari warisan kuliner Indonesia yang layak dibanggakan.",
    ],
    dokumentasi: [
      Berita2a,
      Berita2b,
      Berita2c,
      Berita2d,
      Berita2e,
      Berita2f,
      Berita2g,
      Berita2h,
      Berita2i,
      Berita2j,
    ],
    tags: ["Pelatihan", "Digitalisasi", "Branding"],
  },
  {
    id: "lontong-experience-day",
    title: "LONTONG EXPERIENCE DAY - LESTARIKAN BUDAYA DAN LEZATNYA LONTONG",
    thumbnail: Berita1d,
    author: "Yudistira",
    authorImg: Sigma,
    date: new Date(2025, 4, 3),
    contentText: [
      "Pada hari Sabtu, 3 Mei 2025, pihak berwenang RW 07 bersama dengan Tim Yudistira, para penerima beasiswa Bakti BCA, mengadakan sebuah kegiatan pelatihan yang bertempat di balai RW setempat. Kegiatan ini merupakan bagian dari upaya kolaboratif untuk memberdayakan masyarakat melalui pelestarian tradisi kuliner lokal. Pelatihan ini menargetkan generasi muda, dengan mayoritas peserta berasal dari kalangan anak-anak serta pemuda-pemudi karang taruna yang tinggal di Kampung Lontongku dan sekitarnya.",
      "Pelatihan yang berlangsung selama satu setengah jam, tepatnya dari pukul 10.00 hingga 11.30, difokuskan pada keterampilan pembuatan lontong — salah satu makanan tradisional khas yang telah menjadi identitas kuliner Kampung Lontongku. Kegiatan ini dipandu langsung oleh Ibu Fifi, seorang pengusaha lontong senior yang telah berpengalaman puluhan tahun dalam bidang ini. Dengan gaya yang ramah dan komunikatif, Bu Fifi membagikan ilmu mulai dari pemilihan bahan baku hingga teknik membungkus lontong dengan benar.",
      "Selain sesi pelatihan teknis, acara ini juga dirancang agar menyenangkan dan interaktif. Para peserta dibagi ke dalam beberapa tim kecil untuk mengikuti berbagai permainan edukatif dan perlombaan membuat lontong terbaik. Suasana menjadi semakin semarak ketika para peserta saling berkompetisi dengan antusias, menunjukkan hasil lontong buatan mereka yang beragam dalam bentuk dan ukuran. Tak hanya itu, panitia juga menyiapkan penghargaan khusus bagi tim dengan hasil lontong paling rapi dan kreatif.",
      "Melalui kegiatan ini, para penyelenggara berharap semangat generasi muda untuk menjaga dan melestarikan tradisi lokal dapat semakin tumbuh. Di tengah arus globalisasi dan modernisasi yang kerap membuat generasi muda menjauh dari akar budayanya, pelatihan seperti ini menjadi sangat penting sebagai wadah edukasi sekaligus pelestarian warisan budaya. Tradisi membuat lontong tidak hanya sekadar proses memasak, melainkan juga simbol kekeluargaan dan kebersamaan yang telah lama hidup dalam masyarakat Kampung Lontongku.",
    ],
    dokumentasi: [
      Berita1a,
      Berita1b,
      Berita1c,
      Berita1d,
      Berita1e,
      Berita1f,
      Berita1g,
      Berita1h,
    ],
    tags: ["Pelatihan", "Budaya"],
  },
  {
    id: "ekonomi-sirkular",
    title:
      "EKONOMI SIRKULAR - SOLUSI UNTUK KEBERLANJUTAN SUMBER DAYA DI KAMPUNG LONTONGKU",
    thumbnail: Berita3a,
    author: "Yudistira",
    authorImg: Sigma,
    date: new Date(2025, 4, 3),
    contentText: [
      "Pada hari Sabtu, 3 Mei 2025, RW 07 bersama dengan Tim Yudistira — para penerima beasiswa Bakti BCA — menyelenggarakan kegiatan pelatihan yang berlangsung di balai RW setempat. Kegiatan ini merupakan bagian dari program pemberdayaan masyarakat, khususnya dalam penguatan Usaha Mikro, Kecil, dan Menengah (UMKM) lokal yang menjadi tulang punggung perekonomian di Kampung Lontongku. Pelatihan kali ini menargetkan generasi muda, terutama mereka yang telah berkecimpung sebagai produsen dan pengusaha lokal di wilayah Kampung Lontongku dan sekitarnya.",
      "Pada kesempatan tersebut, peserta mendapatkan materi utama bertajuk “Perencanaan Produksi Berbasis Ekonomi Sirkular” yang disampaikan oleh Pak Arwi Yudhi Koswara, S.T., M.T., seorang dosen aktif dari Institut Teknologi Sepuluh Nopember (ITS) yang juga dikenal atas kiprahnya di bidang Perencanaan Wilayah dan Kota (PWK). Dengan pendekatan yang komunikatif, beliau menjelaskan bagaimana konsep ekonomi sirkular dapat menjadi fondasi baru dalam menjalankan usaha, terutama yang berkaitan dengan produksi makanan tradisional seperti lontong.",
      "Ekonomi sirkular, menurut Pak Arwi, memiliki keunggulan dalam meminimalkan penggunaan sumber daya, mengurangi timbunan sampah dan emisi, serta memperpanjang umur pemanfaatan produk. Ia juga menyoroti potensi besar dari pemanfaatan limbah produksi, seperti daun pembungkus lontong, untuk diolah menjadi pupuk organik dan produk ramah lingkungan lainnya. Materi ini sangat relevan mengingat banyak pelaku usaha lokal yang selama ini masih menjalankan usaha secara konvensional tanpa mempertimbangkan keberlanjutan.",
      "Selain membahas konsep dasar dan manfaat ekonomi sirkular, Pak Arwi juga membagikan strategi konkret untuk mendorong pertumbuhan UMKM. Strategi tersebut mencakup pemanfaatan platform digital untuk pemasaran, penguatan identitas produk melalui inovasi kemasan dan cerita brand, pengembangan kemitraan strategis, hingga dorongan untuk terus berinovasi dalam lini produk. Agar suasana pelatihan lebih hidup, beliau juga mengadakan sesi kuis interaktif dengan hadiah menarik, yang sukses meningkatkan antusiasme peserta hingga akhir sesi.",
      "Dengan adanya pelatihan ini, diharapkan para pelaku usaha lokal di Kampung Lontongku dapat memperoleh wawasan yang lebih luas dan aplikatif untuk memperkuat bisnis mereka. Tidak hanya bertahan di tengah tantangan ekonomi, tetapi juga memiliki daya saing tinggi serta kontribusi terhadap kelestarian lingkungan melalui penerapan prinsip ekonomi sirkular. Ini menjadi langkah penting dalam menjadikan Kampung Lontongku sebagai contoh sukses integrasi budaya lokal dengan praktik usaha berkelanjutan.",
    ],
    dokumentasi: [Berita3a, Berita3b, Berita3c, Berita3d, Berita3e],
    tags: ["Pelatihan", "Ekonomi", "Talk Show"],
  },
  {
    id: "lontong-heritage-day",
    title: "LONTONG HERITAGE DAY - FESTIVAL BUDAYA LONTONG DAN UMKM LOKAL",
    thumbnail: Berita4o,
    author: "Yudistira",
    authorImg: Sigma,
    date: new Date(2025, 4, 12),
    contentText: [
      "Pada hari Senin, 12 Mei 2025, RW 07 bekerja sama dengan UMKM lokal serta Tim Yudhistira — para penerima beasiswa Bakti BCA — menyelenggarakan sebuah festival bazar yang meriah di sepanjang jalan depan balai RW 07. Acara yang berlangsung dari pukul 18.00 hingga 21.00 ini menjadi salah satu bagian dari program pemberdayaan masyarakat, khususnya dalam meningkatkan daya tarik wisata lokal sekaligus memberikan ruang bagi UMKM Kampung Lontongku untuk memasarkan produk mereka secara langsung kepada masyarakat.",
      "Festival ini menampilkan beragam stand kuliner dan hiburan menarik. Makanan berbahan dasar lontong menjadi primadona, mulai dari gado-gado, lontong kikil, hingga berbagai olahan kreatif lainnya yang mencerminkan kekayaan kuliner lokal. Tak hanya itu, pengunjung juga dapat menikmati aneka makanan lain, menambah keberagaman yang menggugah selera para pecinta kuliner. Hiburan juga tak kalah seru, mulai dari atraksi menangkap ikan, menembak mainan, hingga wahana-wahana yang menjadi favorit anak-anak. Keragaman ini menciptakan suasana yang semarak, penuh tawa, dan keceriaan sepanjang malam.",
      "Salah satu daya tarik utama festival adalah acara panggung yang dikemas dengan apik. Di pertengahan acara, festival dibuka secara resmi oleh tokoh-tokoh penting penyelenggara seperti ketua RW, perwakilan komunitas, dan ketua Tim Yudhistira. Setelah itu, para penonton disuguhi pertunjukan mini teater yang dibintangi anak-anak dari Kampung Lontongku. Aksi lucu dan menggemaskan mereka sukses mencuri perhatian dan mencairkan suasana, yang kemudian ditutup dengan tarian bersama Tim Yudhistira di atas panggung.",
      "Acara berlanjut dengan sesi talk show yang menghadirkan dua produsen lontong senior. Mereka berbagi kisah dan wawasan mengenai sejarah serta tantangan dalam mengembangkan Kampung Lontongku sebagai sentra penghasil lontong terkemuka. Kemudian, MC festival mengajak pengunjung menjelajahi berbagai stand sambil mewawancarai UMKM peserta. Kemeriahan semakin terasa saat pengunjung beruntung mendapatkan door prize, dan penghargaan diberikan kepada stand favorit pilihan pengunjung. Anak-anak kembali menyemarakkan suasana lewat sesi karaoke spontan yang menghibur semua kalangan.",
      "Menjelang penutupan, Tim Yudhistira menyerahkan plakat kenang-kenangan kepada RW 07 sebagai simbol apresiasi atas kerja sama dan dukungan selama kegiatan berlangsung. Acara pun resmi ditutup oleh MC dan diakhiri dengan sesi dokumentasi bersama seluruh panitia dan peserta. Festival ini juga turut diliput oleh beberapa mahasiswa aktif yang tertarik mendokumentasikan inisiatif pemberdayaan lokal ini sebagai praktik baik.",
      "Dengan terselenggaranya festival ini, diharapkan nama Kampung Lontongku semakin dikenal luas dan produk-produk UMKM, khususnya berbasis lontong, dapat terus dilestarikan serta berkembang pesat ke depannya. Inisiatif ini menjadi langkah konkret dalam memajukan ekonomi lokal berbasis budaya dan partisipasi masyarakat.",
    ],
    dokumentasi: [Berita4a, Berita4b, Berita4c, Berita4d, Berita4e, Berita4f, Berita4g, Berita4h, Berita4i, Berita4j, Berita4k, Berita4l, Berita4m, Berita4n, Berita4o, Berita4p, Berita4q, Berita4r, Berita4s, Berita4t, Berita4u],
    tags: ["Festival", "Bazar", "Budaya", "Talk Show"],
  },
];