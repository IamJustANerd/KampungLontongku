import { Title, Meta } from "react-head";

import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// Slide 1
import Background1 from "../assets/kontak/placeHolder1.jpg";

// Slide 2
const contacts = [
  { name: "Pak Soleh", number: "6288989926873" },
  { name: "Bu Fifi", number: "6281231070484" },
  { name: "Bu Sulis", number: "6287720243373" },
  // Butuh data ges
];

export default function Home() {
  return (
    <>
      <Title>Hubungi Kami | Kampung Lontongku</Title>
      <Meta
        name="description"
        content="Hubungi produsen lontong Kampung Lontongku untuk pertanyaan atau pemesanan produk. Kami selalu siap melayani Anda."
      />
      <Meta
        name="keywords"
        content="kontak Kampung Lontongku, pemesanan lontong, hubungi kami, Kampung Lontongku, kampung lontongku, kampung lontong"
      />
      <Meta property="og:title" content="Hubungi Kami | Kampung Lontongku" />
      <Meta
        property="og:description"
        content="Hubungi produsen lontong Kampung Lontongku untuk pertanyaan atau pemesanan produk. Kami selalu siap melayani Anda."
      />
      <Meta
        property="og:image"
        content="https://kampunglontongku.com/assets/logo.png"
      />
      <Meta name="twitter:card" content="summary_large_image" />

      <div className="relative flex flex-col bg-green-1 h-full w-full">
        <NavBar />

        {/* Slide 1 - Title */}
        {/* Desktop (md ke atas) */}
        <div className="absolute top-0 h-[100vh] hidden md:block overflow-hidden">
          <div className="flex flex-row h-full">
            <div className="w-1/2 h-full overflow-hidden">
              <img src={Background1} className="h-full w-full object-cover" />
            </div>
            <div className="w-1/2 aspect-square flex flex-col justify-center px-[2rem]">
              {/* Title */}
              <div className="md:text-[36px] lg:text-[48px] xl:text-[64px] font-troy text-white-1">
                <h1>KAMPUNG</h1>
                <h1>LONTONGKU</h1>
                <h1 className="md:text-[36px] lg:text-[36px] xl:text-[48px] font-garamond leading-[1.3] md:leading-[1.2]">
                  selalu
                </h1>
                <h1>ADA UNTUKMU</h1>
              </div>

              {/* Description */}
              <p className="md:text-[18px] lg:text-[24px] xl:text-[24px] md:mt-[1rem] font-fredoka text-white-1 text-justify">
                Tertarik untuk membeli lontong kami? Hubungi kontak di bawah ini
                ya~
              </p>
            </div>
          </div>
        </div>

        {/* Mobile (md ke bawah) */}
        <div className="absolute top-0 h-[100vh] w-full block md:hidden">
          <div className="flex flex-col w-full h-full">
            <div className="h-1/2 overflow-hidden w-full">
              <img src={Background1} className="w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center px-[1rem] py-[1rem]">
              {/* Title */}
              <div className="text-[40px] font-troy text-white-1 text-center">
                <h1>KAMPUNG</h1>
                <h1>LONTONGKU</h1>
                <h1 className="text-[48px] font-garamond leading-[1.3]">
                  selalu
                </h1>
                <h1>ADA UNTUKMU</h1>
              </div>

              {/* Description */}
              <p className="text-[16px] mt-[1rem] font-fredoka text-white-1 text-center">
                Tertarik untuk membeli lontong kami? Hubungi kontak di bawah ini
                ya~
              </p>
            </div>
          </div>
        </div>

        {/* Slide 2 - Kontak */}
        <div className="mt-[100vh] md:mt-[calc(100vh-6rem)] mb-[1rem] md:mb-[2rem] px-[1rem] md:px-[2rem]">
          <h1 className="font-troy text-[24px] md:text-[48px] text-white-1 xl:mt-[4rem]">
            Produsen Lontong
          </h1>

          <div className="flex flex-col gap-4 mt-4">
            {contacts.map((contact, index) => (
              <a
                key={index}
                href={`https://wa.me/${contact.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-[14px] md:text-[16px] lg:text-[24px] w-fit h-[2rem] md:h-[3rem] rounded-[2rem] overflow-hidden group"
              >
                <div className="absolute inset-0 bg-green-5 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-4 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                <div className="relative flex items-center justify-center text-white px-[1rem] py-[6px] font-fredoka h-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    className="w-6 h-6 text-white fill-current ml-[8px]"
                  >
                    <path d="M16.04 2.01C8.65 2.01 2.51 8.15 2.51 15.54c0 2.73.72 5.27 2.08 7.52L2 30l7.19-2.46c2.16 1.17 4.59 1.78 7.08 1.78h.01c7.39 0 13.53-6.14 13.53-13.53S23.43 2.01 16.04 2.01zm0 24.84c-2.21 0-4.38-.6-6.26-1.73l-.45-.27-4.28 1.46 1.43-4.17-.29-.47a11.46 11.46 0 01-1.73-6.06c0-6.34 5.16-11.5 11.5-11.5S27.54 9.2 27.54 15.54c0 6.34-5.16 11.5-11.5 11.5zm6.33-8.68c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18s-.9 1.14-1.1 1.38c-.2.23-.4.26-.75.09-.35-.18-1.49-.55-2.84-1.77-1.05-.94-1.76-2.1-1.97-2.45-.2-.35-.02-.54.15-.72.15-.15.35-.4.52-.6.17-.2.23-.35.35-.58.12-.23.06-.43-.03-.6-.09-.18-.78-1.88-1.07-2.57-.28-.68-.57-.58-.78-.59-.2-.01-.43-.01-.66-.01-.23 0-.6.09-.91.43-.31.35-1.19 1.16-1.19 2.83 0 1.66 1.22 3.28 1.39 3.51.17.23 2.4 3.65 5.81 5.12.81.35 1.44.55 1.93.7.81.26 1.55.22 2.13.13.65-.1 2.07-.85 2.36-1.67.29-.81.29-1.51.2-1.67-.09-.15-.32-.23-.66-.4z" />
                  </svg>
                  <p className="ml-[1rem] underline mr-[8px]">{contact.name}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
