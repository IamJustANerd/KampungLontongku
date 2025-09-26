import { useState } from "react";
import { Title, Meta } from "react-head";

import NavBar from "../components/NavBar"
import Footer from "../components/Footer";
// import Logo from "../assets/logo.png"

// Slide 1
import Background1a from "../assets/landingPage/hero.jpg"
import Background1b from "../assets/landingPage/hero2.jpg"
import Background2 from "../assets/landingPage/placeHolder2.jpg"

// Slide 2
import AboutUsLogo from "../assets/landingPage/aboutUs.png"
import BeritaTerbaruLogo from "../assets/landingPage/beritaTerbaru.png"
import KontakKamiLogo from "../assets/landingPage/kontak.png"
import LeftButton from "../assets/landingPage/leftButton.svg"
import RightButton from "../assets/landingPage/rightButton.svg"

// Slide 3
import Bingkai from "../assets/landingPage/BingkaiYud.png"
import Ikon from "../assets/landingPage/IkonYud.png"
import Kipas1 from "../assets/landingPage/Kipas1Yud.png"
import Kipas2 from "../assets/landingPage/Kipas2Yud.png"
import Judul from "../assets/landingPage/JudulYud.png"

// Slide 4
// import KucingTidur from "../assets/logo.gif"

export default function Home() {
  const slides = [
    {
      image: AboutUsLogo,
      href: "/tentang-kami",
      title: "TENTANG KAMI",
      description:
        "Cari tahu lebih banyak tentang kampung kami yuk! Bisa kamu lakukan dengan klik tombol di atas ya~",
    },
    {
      image: BeritaTerbaruLogo,
      href: "/berita",
      title: "BERITA TERBARU",
      description:
        "Ikuti berita terbaru agar kamu ga ketinggalan informasi di komunitas kami!",
    },
    {
      image: KontakKamiLogo,
      href: "/kontak",
      title: "KONTAK KAMI",
      description:
        "Ikuti berita terbaru agar kamu ga ketinggalan informasi di komunitas kami!",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToVideo = () => {
    const videoElement = document.getElementById("video");
    if (videoElement) {
      videoElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Title>Kampung Lontongku | Pusat Lontong Tradisional</Title>
      <Meta
        name="description"
        content="Temukan kelezatan lontong autentik buatan warga lokal di Kampung Lontongku."
      />
      <Meta
        name="keywords"
        content="lontong, makanan tradisional, kampung lontong, Kampung Lontongku, kampung lontongku, Surabaya, Wonokusumo"
      />
      <Meta property="og:title" content="Kampung Lontongku" />
      <Meta
        property="og:description"
        content="Pusat lontong dan kuliner tradisional dari warga lokal."
      />
      <Meta
        property="og:image"
        content="https://kampunglontongku.com/assets/logo.png"
      />
      <Meta name="twitter:card" content="summary_large_image" />

      <div className="bg-light">
        <div className="relative flex flex-col h-full w-full">
          <NavBar />

          {/* Slide 1 - Welcome! */}
          <div className="z-0 absolute w-full md:mt-0 h-screen">
            <img
              src={Background1a}
              className="w-full h-full object-cover flex md:hidden"
              alt="Background"
            />
            <img
              src={Background1b}
              className="w-full h-full object-cover hidden md:flex"
              alt="Background"
            />
          </div>

          <div className="z-1 text-[36px] md:text-[36px] lg:text-[48px] xl:text-[60px] text-yellow-1 font-semibold leading-[1.2] mt-[2rem] md:mt-[2rem] w-full flex flex-row justify-between">
            <div className="flex flex-col md:pr-[2rem] pl-[1rem] md:pl-[2rem] ml-[0rem] sm:ml-[4rem] md:ml-[6rem]">
              <p className="font-troy [text-shadow:_-1px_-1px_0_#B8860B,1px_-1px_0_#B8860B,_-1px_1px_0_#B8860B,1px_1px_0_#B8860B]">
                WELCOME{" "}
              </p>

              <p>
                <span className="font-garamond text-[60px] leading-[0.5] md:leading-[0.8] [text-shadow:_-1px_-1px_0_#B8860B,1px_-1px_0_#B8860B,_-1px_1px_0_#B8860B,1px_1px_0_#B8860B]">
                  to{" "}
                </span>
                <span className="font-troy [text-shadow:_-1px_-1px_0_#B8860B,1px_-1px_0_#B8860B,_-1px_1px_0_#B8860B,1px_1px_0_#B8860B]">
                  KAMPUNG
                </span>
              </p>

              <p>
                <span className="font-troy text-green-1 [text-shadow:_-1px_-1px_0_#3e5e33,1px_-1px_0_#3e5e33,_-1px_1px_0_#3e5e33,1px_1px_0_#3e5e33]">
                  LONTONG
                </span>
                <span className="font-troy text-brown-7 text-[28px] md:text-[28px] lg:text-[40px] [text-shadow:_-1px_-1px_0_#804a08,1px_-1px_0_#804a08,_-1px_1px_0_#804a08,1px_1px_0_#804a08]">
                  #KU
                </span>
              </p>

              <div
                onClick={scrollToVideo} // Add this
                className="text-[16px] md:text-[16px] lg:text-[24px] rounded-[2rem] mt-[1rem] w-fit px-[1rem] py-[6px] flex flex-row items-center
            transition duration-300 ease-in-out
            text-green-1 bg-white-1 hover:text-white-1 hover:bg-green-1 cursor-pointer" // Added cursor-pointer
              >
                Selengkapnya
                <svg
                  className="w-6 h-3 md:w-6 lg:w-8 md:h-3 lg:h-4 opacity-60 ml-[1rem]"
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
          </div>

          {/* Slide 2 - About */}
          <div className="z-1 bg-white-1 w-full mt-[50vh] md:mt-[4rem] lg:mt-[10rem]">
            {/* Text */}
            <div className="flex flex-row w-full">
              <div className="flex w-0 md:w-[50%] md:max-w-[50%]"></div>

              <div className="mt-[1rem] md:mt-[2rem] flex w-[100%] md:w-[50%] md:max-w-[50%] pl-[1rem] md:pl-[0rem] pr-[1rem] md:pr-[2rem]">
                <p className="text-ellipsis text-green-1 text-justify w-[25rem] text-[16px] md:text-[14px] lg:text-[16px] font-fredoka">
                  Kampung Lontongku berada di Kelurahan Wonokusumo, Kecamatan
                  Semampir, Kota Surabaya. Nama 'Kampung Lontongku' sendiri
                  diberikan secara resmi pada tahun 2006 oleh Ibu Tri
                  Rismaharini, yang saat itu menjabat sebagai Wali Kota
                  Surabaya.
                </p>
              </div>
            </div>

            {/* Sections (tampilannya bergantung pada ukuran device) */}
            {/* md and above */}
            <div className="hidden md:flex mt-[2rem] justify-between items-center text-center">
              <div className="w-1/3 px-[2rem] py-[2rem] border-white-3 border-[1px]">
                <img src={AboutUsLogo} className="w-full"></img>

                <div className="text-center md:text-[24px] text-green-1 lg:text-[36px] font-troy">
                  <p>TENTANG</p>
                  <p>KAMI</p>
                </div>

                <a href="/tentang-kami">
                  <div className="relative mx-auto w-[6rem] h-[2rem] mt-4 rounded-[2rem] overflow-hidden group">
                    <div className="absolute inset-0 bg-green-2 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                    <div className="relative flex items-center justify-center text-white text-[15px] font-fredoka font-semibold h-full">
                      <svg
                        className="w-6 h-4 opacity-30"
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

                <p className="mt-4 text-green-1  font-fredoka md:text-[14px] lg:text-[16px] h-[10rem]">
                  Cari tahu lebih banyak tentang Kampung Lontongku yuk! Bisa
                  kamu lakukan dengan klik tombol di atas ya~
                </p>
              </div>

              <div className="w-1/3 px-[2rem] py-[2rem] border-white-3 border-[1px]">
                <img src={BeritaTerbaruLogo} className="w-full"></img>

                <div className="text-center md:text-[24px] text-green-1 lg:text-[36px] font-troy">
                  <p>BERITA</p>
                  <p>TERBARU</p>
                </div>

                <a href="/berita">
                  <div className="relative mx-auto w-[6rem] h-[2rem] mt-4 rounded-[2rem] overflow-hidden group">
                    <div className="absolute inset-0 bg-green-2 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                    <div className="relative flex items-center justify-center text-white text-[15px] font-fredoka font-semibold h-full">
                      <svg
                        className="w-6 h-4 opacity-30"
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

                <p className="mt-4 text-green-1 font-fredoka md:text-[14px] lg:text-[16px] h-[10rem]">
                  Ikuti berita terbaru agar kamu ga ketinggalan informasi di
                  komunitas Kampung Lontongku!
                </p>
              </div>

              <div className="w-1/3 px-[2rem] py-[2rem] border-white-3 border-[1px]">
                <img src={KontakKamiLogo} className="w-full"></img>

                <div className="text-center md:text-[24px] text-green-1 lg:text-[36px] font-troy">
                  <p>KONTAK</p>
                  <p>KAMI</p>
                </div>

                <a href="kontak">
                  <div className="relative mx-auto w-[6rem] h-[2rem] mt-4 rounded-[2rem] overflow-hidden group">
                    <div className="absolute inset-0 bg-green-2 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                    <div className="relative flex items-center justify-center text-white text-[15px] font-fredoka font-semibold h-full">
                      <svg
                        className="w-6 h-4 opacity-30"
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

                <p className="mt-4 text-green-1  font-fredoka md:text-[14px] lg:text-[16px] h-[10rem]">
                  Jika kamu tertarik untuk membeli lontong di Kampung Lontongku,
                  silakan hubungi kami melalui tombol di atas ya~
                </p>
              </div>
            </div>

            {/* below md */}
            <div className="mt-[2rem] px-[1rem] flex md:hidden flex-col md:flex-row">
              <div className="relative w-full h-fit overflow-hidden">
                {/* Slides */}
                <div
                  className="flex transition-transform duration-500 w-full"
                  style={{ transform: `translateX(-${current * 100}%)` }}
                >
                  {slides.map((slide, idx) => (
                    <div
                      key={idx}
                      className="w-full flex-shrink-0 flex flex-col items-center text-center"
                    >
                      <img
                        src={slide.image}
                        alt={`Slide ${idx}`}
                        className="w-full max-w-[50%] px-[2rem] rounded-lg"
                      />

                      <p className="mt-4 text-[24px] font-troy text-green-1">
                        {slide.title}
                      </p>

                      <a
                        href={slide.href}
                        className="relative mx-auto w-[6rem] h-[2rem] mt-4 rounded-[2rem] overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-green-2 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                        <div className="relative flex items-center justify-center text-white text-[15px] font-fredoka font-semibold h-full">
                          <svg
                            className="w-6 h-4 opacity-30"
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
                      </a>

                      <p className="mt-2 text-[16px] font-fredoka text-green-1">
                        {slide.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 transition p-2 rounded-full z-10"
                >
                  <img src={LeftButton} className="scale-50 md:scale-75" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 transition p-2 rounded-full z-10"
                >
                  <img src={RightButton} className="scale-50 md:scale-75" />
                </button>

                {/* Dots */}
                <div className="h-[2rem] items-center flex">
                  <div className="absolute w-full flex justify-center gap-3">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`h-2 md:h-3 w-2 md:w-3 rounded-full ${
                          current === idx ? "bg-green-1" : "bg-green-2"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Parallax with overlay */}
          <div
            className="relative h-[20rem] md:h-[30rem] lg:h-[40rem] bg-fixed bg-center bg-cover"
            style={{ backgroundImage: `url(${Background2})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-1 opacity-50"></div>
          </div>

          {/* Slide 3 - How to Visit */}
          <div className="h-[135rem] md:h-[160rem] lg:h-[230rem] relative bg-white-1">
            <p className="text-center text-green-1  text-[36px] md:text-[36px] lg:text-[48px] font-troy mt-[2rem] md:h-[5rem] lg:h-[10rem]">
              TIPS MENGUNJUNGI KAMI
            </p>

            {/* Sticky */}
            <div className="w-full flex flex-row mt-[4rem] md:mt-[0] text-green-1">
              <div className="w-1/3 max-w-1/3">
                <div className="ml-[1rem] md:ml-[2rem] font-fredoka h-[20rem] md:h-[25rem] lg:h-[35rem] pr-[1rem] md:pr-[2rem] flex flex-col items-center justify-center">
                  <div className="flex flex-col">
                    <p className="text-[24px] md:text-[36px] lg:text-[48px] text-left">
                      1. Pakai Motor Aja!
                    </p>
                    <p className="text-[12px] md:text-[16px] lg:text-[24px] text-ellipsis text-justify">
                      Karena jalanan di sini agak terbatas, paling pas kalau
                      kamu pakai <b>motor</b> biar perjalananmu lancar jaya
                      sampai tujuan.
                    </p>
                  </div>
                </div>

                <div className="h-[20rem] md:h-[25rem] lg:h-[35rem]"></div>

                <div className="ml-[1rem] md:ml-[2rem] font-fredoka h-[20rem] md:h-[25rem] lg:h-[35rem] pr-[2rem] flex flex-col items-center justify-center">
                  <div className="flex flex-col">
                    <p className="text-[24px] md:text-[36px] lg:text-[48px] text-left">
                      3. Datang Lebih Pagi!
                    </p>
                    <p className="text-[12px] md:text-[16px] lg:text-[24px] text-ellipsis text-justify">
                      Mayoritas produsen lontong di sini biasanya mulai produksi
                      pagi-pagi dan seringnya sudah beres di siang hari. Jadi,
                      kalau mau lihat proses pembuatannya, mending datang{" "}
                      <b>lebih pagi!</b>
                    </p>
                  </div>
                </div>

                <div className="h-[20rem] md:h-[25rem] lg:h-[35rem]"></div>

                <div className="ml-[1rem] md:ml-[2rem] font-fredoka h-[20rem] md:h-[25rem] lg:h-[35rem] pr-[2rem] flex flex-col items-center justify-center">
                  <div className="flex flex-col">
                    <p className="text-[18px] md:text-[36px] lg:text-[48px] text-left">
                      5. Berikan Senyum Terbaikmu
                    </p>
                    <p className="text-[12px] md:text-[16px] lg:text-[24px] text-ellipsis text-justify">
                      Di Kampung Lontongku, <b>satu senyumanmu</b> akan dibalas
                      dengan seribu kehangatan dan keramahan. Jadi, jangan ragu
                      berikan senyum terbaikmu ya!
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-[120rem] xs:h-[125rem] md:h-[150rem] lg:h-[220rem] relative w-1/3 max-w-1/3">
                <div className="z-1 sticky top-[1rem] md:top-[1rem] lg:top-[2rem] w-full h-[20rem] md:h-[25rem] lg:h-[35rem] items-center flex">
                  <img
                    src={Bingkai}
                    className="mx-auto w-[8rem] md:w-[13rem] lg:w-[21rem]"
                  />
                </div>

                <div className="z-1 sticky top-[1rem] md:top-[1rem] lg:top-[2rem] w-full pr-[4rem] md:pr-[5rem] lg:pr-[7.5rem] h-[20rem] md:h-[25rem] lg:h-[35rem] items-center flex">
                  <img
                    src={Kipas1}
                    className="mx-auto w-[4rem] md:w-[6rem] lg:w-[9rem]"
                  />
                </div>

                <div className="z-1 sticky top-[14px] md:top-[14px] lg:top-[30px] w-full pl-[3.5rem] md:pl-[5rem] lg:pl-[7.5rem] h-[20rem] md:h-[25rem] lg:h-[35rem] items-center flex">
                  <img
                    src={Kipas2}
                    className="mx-auto w-[4rem] md:w-[6rem] lg:w-[9rem]"
                  />
                </div>

                <div className="z-1 sticky top-[1rem] md:top-[1rem] lg:top-[2rem] w-full md:pl-[1rem] h-[20rem] md:h-[25rem] lg:h-[35rem] items-center flex">
                  <img
                    src={Ikon}
                    className="mx-auto w-[4.5rem] md:w-[7rem] lg:w-[10rem]"
                  />
                </div>

                <div className="z-1 sticky top-[4rem] md:top-[5rem] lg:top-[8rem] w-full h-[20rem] md:h-[25rem] lg:h-[35rem] items-center flex">
                  <img
                    src={Judul}
                    className="mx-auto w-[6rem] md:w-[8rem] lg:w-[12rem] "
                  />
                </div>
              </div>

              <div className="w-1/3 max-w-1/3">
                <div className="h-[20rem] md:h-[25rem] lg:h-[35rem]"></div>

                <div className="mr-[2rem] font-fredoka h-[20rem] md:h-[25rem] lg:h-[35rem] pl-[2rem] flex flex-col items-center justify-center">
                  <div className="flex flex-col">
                    <p className="text-[24px] md:text-[36px] lg:text-[48px] text-right">
                      2. Janjian Dulu Ya!
                    </p>
                    <p className="text-[12px] md:text-[16px] lg:text-[24px] text-ellipsis text-justify">
                      Sebelum mampir, jangan lupa{" "}
                      <b>kabari produsen lontongnya</b> dulu ya. Biar mereka
                      siap-siap menyambut kedatanganmu.
                    </p>
                  </div>
                </div>

                <div className="h-[20rem] md:h-[25rem] lg:h-[35rem]"></div>

                <div className="mr-[2rem] font-fredoka h-[20rem] md:h-[25rem] lg:h-[35rem] pl-[2rem] flex flex-col items-center justify-center">
                  <div className="flex flex-col">
                    <p className="text-[24px] md:text-[36px] lg:text-[48px] text-right">
                      4. Sistem Pesan Dulu (Pre-Order)
                    </p>
                    <p className="text-[12px] md:text-[16px] lg:text-[24px] text-ellipsis text-justify">
                      Kalau mau beli lontong, kamu wajib <b>pesan dulu</b> ke
                      produsennya. Tujuannya biar produsen lontongnya bisa
                      menyiapkan lontong pesanananmu terlebih dahulu dengan
                      sepenuh hati~
                    </p>
                  </div>
                </div>

                <div className="h-[20rem] md:h-[25rem] lg:h-[35rem]"></div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full z-[20] pointer-events-none">
              <div className="absolute bottom-0 w-full h-[20rem] md:h-[25rem] lg:h-[40rem] bg-green-2 flex justify-center items-center px-[1rem] md:px-[2rem]">
                <p className="text-green-3 text-[24px] md:text-[24px] lg:text-[36px] font-troy text-justify md:text-center">
                  "Kampung Lontongku – Surga Lontong Nusantara"
                </p>
              </div>
            </div>
          </div>

          {/* Slide 4 - Video */}
          <div className="bg-white-1">
            <p className="text-[24px] text-green-1 md:text-[24px] lg:text-[36px] font-troy text-justify md:text-center mt-[4rem] px-[1rem]">
              Intip Keseruan Kampung Kami Yuk!
            </p>

            {/* Ntar ini buat video after movie kalau udah ada */}
            {/* <div className="flex justify-center mt-[2rem] px-4">
              <div className="w-full max-w-[800px] aspect-video">
                <iframe
                  className="w-full h-full rounded-[1rem]"
                  src="https://www.youtube.com/embed/0m5dGYi-gOA"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div> */}
            <div className="px-[1rem] md:px-[2rem]" id="video">
              <div className="rounded-[2rem] h-[25rem] md:h-[25rem] lg:h-[40rem] w-full bg-green-2 mx-auto mt-[4rem] mb-[4rem]">
                <div className="flex flex-col h-full items-center justify-center">
                  {/* <img src={Logo} /> */}
                  <iframe
                    src="https://drive.google.com/file/d/1SbM5p_xGJfyQzjsdMMNuGGLufQMYqVER/preview"
                    allow="autoplay"
                    className="w-full h-full rounded-[1rem]"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}
