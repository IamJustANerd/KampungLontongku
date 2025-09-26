// import { useState } from "react";
import { Title, Meta } from "react-head";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// Slide 2
import vision from "../assets/aboutUs/vision.svg";
import mission from "../assets/aboutUs/mission.png";
import value from "../assets/aboutUs/value.png";

// Slide 3
// import Sigma from "../assets/aboutUs/sigma.png"
// import LeftButton from "../assets/aboutUs/leftButton.svg"
// import RightButton from "../assets/aboutUs/rightButton.svg"

// Slide 4
// import Location from "../assets/aboutUs/lokasi.jpg";

const linkGoogleMaps = "https://maps.app.goo.gl/R3igKZSSzYrev6WT7";

export default function Home() {
  // const slides = [
  //   {
  //     image: Sigma,
  //     quote: "Ini bukan hanya soal lontong, tetapi tradisi dan masa depan kita juga",
  //     description: "Power Ranger Merah, Mas Sigma 1",
  //   },
  //   {
  //     image: Sigma,
  //     quote: "HOREEEEEE AKU JADI PRESIDENNNNN",
  //     description: "Presiden Wakanda, Mas Sigma 2",
  //   },
  //   {
  //     image: Sigma,
  //     quote: "Bolanya mana? Kok lontong semua?",
  //     description: "Pelatih Sepak Bola EMYU, Mas Sigma 3",
  //   },
  //   {
  //     image: Sigma,
  //     quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut mikel ganteng et dolore magna aliqua.",
  //     description: "Si Paling Lorem Ipsum, Mas Sigma 4",
  //   }
  // ];

  // const [current, setCurrent] = useState(0);

  // const nextSlide = () => {
  //   setCurrent((prev) => (prev + 1) % slides.length);
  // };

  // const prevSlide = () => {
  //   setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  // };

  return (
    <>
      <Title>Tentang Kami | Kampung Lontongku</Title>
      <Meta
        name="description"
        content="Pelajari lebih lanjut tentang Kampung Lontongku — sebuah komunitas kuliner yang memberdayakan warga lokal dengan produksi lontong tradisional."
      />
      <Meta
        name="keywords"
        content="tentang Kampung Lontongku, komunitas kuliner, makanan, Kampung Lontongku, kampung lontongku, lontong, kampung lontong"
      />
      <Meta property="og:title" content="Tentang Kami | Kampung Lontongku" />
      <Meta
        property="og:description"
        content="Kenali sejarah dan misi Kampung Lontongku sebagai pusat produksi lontong lokal berkualitas tinggi."
      />
      <Meta
        property="og:image"
        content="https://kampunglontongku.com/assets/logo.png"
      />
      <Meta name="twitter:card" content="summary_large_image" />

      <div className="relative flex flex-col bg-green-1 h-full w-full">
        <NavBar />

        {/* Slide 1 - Title */}
        <div className="z-1 text-white-1 leading-[1.2] mb-[30vh] md:mb-[30vh] mt-[1rem] md:mt-[20vh] lg:mt-[4rem] w-full flex flex-row justify-between">
          <div className="flex flex-col w-full">
            <div className="text-[36px] md:text-[64px] lg:text-[96px] mt-[30vh] md:mt-0 text-left md:text-center px-[1rem] md:px-[2rem]">
              <p className="font-troy leading-[0.7]">KENALAN YUK</p>
              <p className="font-garamond text-[36px] md:text-[60px] lg:text-[60px] leading-[1.3] md:leading-[1.8]">
                dengan
              </p>
              <p className="font-troy">KAMPUNG</p>
              <p className="font-troy">LONTONGKU!</p>
            </div>

            <p className="text-[16px] md:text-[24px] lg:text-[24px] w-full md:w-1/2 h-fit mx-auto mt-[1rem] text-left md:text-center px-[1rem] md:px-[2rem] text-ellipsis">
              Temukan cerita, semangat, dan cita rasa khas dari kampung
              penghasil lontong yang penuh kehangatan ini
            </p>
          </div>
        </div>

        {/* Slide 2 - Vision and Mission */}
        <div className="w-full">
          {/* Vision */}
          <div className="w-full flex flex-row">
            <div className="w-1/2 aspect-square bg-yellow-5 text-white-1 py-[1rem] md:py-[2rem] flex flex-col items-center justify-center">
              <p className="font-troy text-[20px] md:text-[48px] lg:text-[64px] px-[1rem] md:px-[2rem]">
                VISI KAMI
              </p>
              <p className="font-fredoka text-[10px] md:text-[18px] lg:text-[24px] px-[1rem] md:px-[2rem] text-ellipsis text-justify">
                Kampung Lontongku berkomitmen untuk menjadi ikon kuliner
                tradisional yang berdaya saing, berkelanjutan, dan menginspirasi
                masyarakat dalam melestarikan warisan budaya lokal.
              </p>
            </div>
            <div className="flex w-1/2 aspect-square bg-white-1 overflow-hidden items-center justify-center">
              <img src={vision} className="w-[5rem] md:w-[10rem]" />
            </div>
          </div>

          {/* Mission */}
          <div className="w-full flex flex-row">
            <div className="flex w-1/2 aspect-square bg-white-1 overflow-hidden items-center justify-center">
              <img src={mission} className="w-[5rem] md:w-[10rem]" />
            </div>
            <div className="w-1/2 aspect-square bg-brown-3 text-white-1 py-[1rem] md:py-[2rem] flex flex-col items-center justify-center">
              <p className="font-troy text-[20px] md:text-[48px] lg:text-[64px] px-[1rem] md:px-[2rem]">
                MISI KAMI
              </p>
              <ul className="font-fredoka text-[7px] md:text-[18px] lg:text-[24px] pr-[1rem] md:pr-[2rem] pl-[2rem] md:pl-[3rem] list-disc text-justify">
                <li>Melestarikan resep lontong tradisional</li>
                <li>Memberdayakan warga melalui pelatihan dan kolaborasi</li>
                <li>Meningkatkan kualitas dan pemasaran produk</li>
                <li>Membangun citra sebagai destinasi wisata kuliner</li>
                <li>Berinovasi tanpa meninggalkan tradisi</li>
              </ul>
            </div>
          </div>

          {/* Value */}
          <div className="w-full flex flex-row">
            <div className="w-1/2 aspect-square bg-yellow-3 text-white-1 py-[1rem] md:py-[2rem] flex flex-col items-center justify-center">
              <p className="font-troy text-[20px] md:text-[48px] lg:text-[64px] px-[1rem] md:px-[2rem]">
                NILAI KAMI
              </p>
              <ul className="font-fredoka text-[7px] md:text-[18px] lg:text-[24px] pr-[1rem] md:pr-[2rem] pl-[2rem] md:pl-[3rem] list-disc text-justify">
                <li>Tradisi: Menjaga warisan budaya lontong</li>
                <li>Gotong Royong: Mengutamakan kebersamaan</li>
                <li>Inovasi: Berkembang tanpa melupakan akar</li>
                <li>Kualitas: Menjaga mutu produk</li>
                <li>Pemberdayaan: Mendorong kemandirian warga</li>
                <li>Hijau: Ramah lingkungan dan berkelanjutan</li>
              </ul>
            </div>
            <div className="flex w-1/2 aspect-square bg-white-1 overflow-hidden items-center justify-center">
              <img src={value} className="w-[5rem] md:w-[10rem]" />
            </div>
          </div>
        </div>

        {/* Slide 3 - Quotes */}
        {/* <div className="bg-green-1 mt-[4rem] mb-[2rem] relative w-full h-fit overflow-hidden">
          <div className="w-full text-center font-troy text-[24px] md:text-[48px] lg:text-[48px] px-[1rem] md:px-[2rem] text-white-1 mb-[4rem] md:mb-[2rem]">
            APA KATA MEREKA?
          </div> */}
        {/* Slides */}
        {/* <div
                className="flex transition-transform duration-500 w-full"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide, idx) => (
                <div
                    key={idx}
                    className="w-full flex-shrink-0 flex flex-col items-center text-center"
                >
                  <img src={slide.image} alt={`Slide ${idx}`} className="w-[10rem] md:w-[15rem] lg:w-[20rem] aspect-square overflow-hidden rounded-full" />

                  <p className="mt-4 text-[18px] md:text-[24px] lg:text-[36px] w-1/2 h-fit text-ellipsis font-garamond text-white-1 relative">
                    {slide.quote}
                    
                    <div className="absolute left-[-1rem] md:left-[-2rem] top-1/2 -translate-y-1/2">
                      “
                    </div>

                    <div className="absolute right-[-1rem] md:right-[-2rem] top-1/2 -translate-y-1/2">
                      ”
                    </div>
                  </p>
                        
                  <p className="mt-[2rem] text-[12px] md:text-[16px] lg:text-[16px] w-1/2 text-ellipsis font-fredoka text-white-1">{slide.description}</p>
                </div>
                ))}
            </div> */}

        {/* Navigation Buttons */}
        {/* <button onClick={prevSlide} className="absolute left-[1rem] md:left-[2rem] top-1/2 -translate-y-1/2 transition p-2 rounded-full z-10">
              <img src={LeftButton} className="scale-50 lg:scale-75" />
            </button>
            <button onClick={nextSlide} className="absolute right-[1rem] md:right-[2rem] top-1/2 -translate-y-1/2 transition p-2 rounded-full z-10">
              <img src={RightButton} className="scale-50 lg:scale-75" />
            </button> */}

        {/* Dots */}
        {/* <div className="mt-[0rem] md:mt-[1rem] h-[2rem] items-center flex">
              <div className="absolute w-full flex justify-center gap-3">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 md:h-2 lg:h-3 w-2 md:w-2 lg:w-3 rounded-full ${
                    current === idx ? "bg-white-3" : "bg-white-1"
                  }`}
                />
              ))}
              </div>
            </div> */}
        {/* <div className="px-[1rem] md:px-[2rem]">
            <div className="rounded-[2rem] h-[25rem] md:h-[25rem] lg:h-[40rem] w-full bg-white-1 mx-auto mt-[4rem] mb-[4rem]">
              <div className="flex flex-col h-full items-center justify-center"> */}
        {/* <img src={Logo} /> */}
        {/* <p className="text-[16px] text-green-1 md:text-[16px] lg:text-[24px] font-fredoka px-[1rem] md:px-[2rem]">
                  Tunggu ya, quotesnya masih dalam proses produksi...
                </p>
              </div>
            </div>
          </div>
        </div> */}

        {/* Slide 4 - Location */}
        <div className="flex flex-row mt-[8rem] md:mt-[12rem] mb-[4rem] px-[1rem] md:px-[2rem] md:gap-[2rem]">
          {/* Parallax image with overlay */}
          <div className="relative w-1/2 rounded-[1rem] aspect-square overflow-hidden">
            <iframe
              src="https://drive.google.com/file/d/1XK3N6IluZyQSy46o3lhRd9BjjS_XK0gB/preview"
              allow="autoplay"
              className="w-full h-full rounded-[1rem]"
            ></iframe>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-yellow-3 opacity-50 rounded-b-[1rem] pointer-events-none"></div>
          </div>

          <div className="w-1/2 flex flex-col px-[1rem] md:px-[2rem] my-auto">
            <p className="font-troy text-white-1 text-[24px] md:text-[48px] lg:text-[64px] text-left">
              KUNJUNGI KAMI
            </p>
            <p className="font-fredoka text-white-1 text-[10px] md:text-[18px] lg:text-[24px] text-ellipsis text-justify">
              Kampung Lontongku terletak di Jalan 12, Kelurahan Wonokusumo,
              Kecamatan Semampir, Surabaya. Kami tunggu kedatanganmu ya~
            </p>

            <a href={linkGoogleMaps}>
              <div className="relative text-[14px] md:text-[16px] lg:text-[24px] w-fit h-[2rem] md:h-[3rem] mt-4 rounded-[2rem] overflow-hidden group">
                <div className="absolute inset-0 bg-white transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-white-3 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                <div className="relative flex items-center justify-center text-white px-[1rem] py-[6px] font-fredoka font-semibold h-full">
                  <p className="text-blue-4">G</p>
                  <p className="text-red-1">o</p>
                  <p className="text-yellow-4">o</p>
                  <p className="text-blue-4">g</p>
                  <p className="text-green-4">l</p>
                  <p className="text-red-1">e</p>
                  <p>&nbsp;</p>
                  <p className="text-gray-1">Maps</p>

                  <svg
                    className="w-4 h-2 md:w-6 md:h-4 opacity-60 text-gray-2 ml-2 md:ml-[1rem]"
                    viewBox="0 0 26 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.5 6L23.5 6"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                    <path
                      d="M19 1.5L23.5 6L19 10.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 1.5L14.5 6L10 10.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1 1.5L5.5 6L1 10.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
