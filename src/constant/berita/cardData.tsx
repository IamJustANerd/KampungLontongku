import Berita1 from "../../assets/berita/data/berita_1.jpeg"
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
    title: "AVENGERS DAN ITS RESMI BEKERJA SAMA! INI KATA REKTOR",
    thumbnail: Berita1,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2025, 4, 12),
    contentText: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ac mauris dui. Quisque accumsan mauris non sodales molestie. Nunc laoreet finibus tortor eu tristique. Curabitur lobortis erat eu consectetur elementum. Mauris in felis velit. Nulla eget ante sit amet elit ultricies condimentum. Nunc a odio risus. Duis tempus dolor sed ex interdum, eget fermentum orci placerat. Nulla auctor dolor a finibus convallis. Maecenas in sem nisi. Fusce mollis ex quis arcu faucibus, id faucibus augue varius. Donec libero leo, finibus a sollicitudin maximus, vestibulum eget quam. Aliquam eu fermentum ligula, nec placerat leo. Etiam quis diam eu nisi maximus elementum.",
      "Proin eleifend ultrices ultrices. Mauris sit amet vulputate metus. Praesent porttitor orci sit amet facilisis ultrices. Vestibulum efficitur massa eget consequat sodales. Praesent sit amet placerat nulla, eu ornare dolor. Duis ac risus lorem. Integer vitae justo dui. Sed ultrices libero eget risus molestie, sit amet gravida enim ornare. Cras sit amet tellus tristique, tristique enim quis, viverra magna. Aenean vehicula facilisis sem.",
      "Mauris in dignissim dolor. Phasellus at efficitur ipsum. Sed sodales gravida egestas. Maecenas cursus porta condimentum. Aliquam gravida nibh non orci convallis, non elementum tortor fermentum. Morbi congue volutpat dolor id pellentesque. Interdum et malesuada fames ac ante ipsum primis in faucibus. Aenean nunc erat, mattis id placerat non, interdum pellentesque urna. Quisque suscipit ante quis venenatis ultricies. Suspendisse tellus lectus, rhoncus vel tincidunt eu, sodales ullamcorper lacus.",
      "Pellentesque tristique orci dui, a tristique dolor vestibulum a. Donec vel augue et lorem varius accumsan a quis lorem. Phasellus efficitur, turpis in ultrices imperdiet, sapien erat placerat quam, eu interdum est massa eget magna. Donec condimentum eleifend magna sed convallis. Cras sed condimentum ligula. Duis consequat enim non augue sollicitudin maximus quis a lacus. Aliquam tristique velit sit amet ligula sodales, ut ullamcorper ex dignissim. Curabitur volutpat sapien dolor, nec elementum dolor ornare et. Sed id ex nec erat placerat tempus. Mauris dolor massa, vestibulum porta ornare eu, malesuada sit amet ipsum. Aliquam non purus ac tortor vestibulum vestibulum in ac sapien.",
    ],
    dokumentasi: [Berita2, Berita3, Berita4, Berita5, Berita6, Berita7],
    tags: ["Festival", "Budaya"],
  },
  {
    id: "2",
    title: "Kampung Lontongku Dikunjungi Fantastic Four! Ini Kata Mikel",
    thumbnail: Berita2,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2023, 9, 28),
    contentText: [
      "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
    ],
    dokumentasi: ["/path/to/doc3.jpg"],
    tags: ["Kunjungan", "Anak-anak"],
  },
  {
    id: "3",
    title: "Workshop Pembuatan Lontong untuk Pemula",
    thumbnail: Berita3,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2023, 8, 5),
    contentText: [
      "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
    ],
    dokumentasi: [
      "/path/to/doc4.jpg",
      "/path/to/doc5.jpg",
      "/path/to/doc6.jpg",
    ],
    tags: ["Workshop", "Kuliner"],
  },
  {
    id: "4",
    title: "Perayaan Hari Kemerdekaan di Kampung Lontongku",
    thumbnail: Berita4,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2023, 7, 17),
    contentText: [
      "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
    ],
    dokumentasi: ["/path/to/doc7.jpg"],
    tags: ["Kemerdekaan", "Acara"],
  },
  {
    id: "5",
    title: "Kunjungan Dinas Pariwisata ke Kampung Lontongku",
    thumbnail: Berita5,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2023, 6, 22),
    contentText: [
      "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
    ],
    dokumentasi: ["/path/to/doc8.jpg", "/path/to/doc9.jpg"],
    tags: ["Pariwisata", "Kunjungan"],
  },
  {
    id: "6",
    title: "Peluncuran Produk Lontong Kemasan Baru",
    thumbnail: Berita6,
    author: "Mas Sigma",
    authorImg: Sigma,
    date: new Date(2023, 5, 10),
    contentText: [
      "Festival lontong tahunan kembali digelar dengan meriah di Kampung Lontongku...",
    ],
    dokumentasi: ["/path/to/doc10.jpg"],
    tags: ["Produk", "Kuliner"],
  },
];