import { useState } from 'react';
import Logo from "../assets/logo.png"

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Desktop Navbar (md and above) */}
      <div className="hidden md:flex z-30 w-full flex-row items-center justify-between py-4 sticky top-0">
        <div className="flex w-[50%] pl-[2rem] items-center justify-start">
          <img src={Logo} className="h-[4rem]" alt="Logo"></img>
          <div>
            <span className="z-40 ml-[2rem] md:text-[24px] lg:text-[36px] items-center justify-center transition-colors font-troy text-green-1 [text-shadow:_-1px_-1px_0_#3e5e33,1px_-1px_0_#3e5e33,_-1px_1px_0_#3e5e33,1px_1px_0_#3e5e33]">
              LONTONG
            </span>
            <span className="z-40 md:text-[18px] lg:text-[28px] text-brown-7 items-center justify-center transition-colors font-troy [text-shadow:_-1px_-1px_0_#804a08,1px_-1px_0_#804a08,_-1px_1px_0_#804a08,1px_1px_0_#804a08]">
              #KU
            </span>
          </div>
        </div>

        <div className="flex w-[50%] pr-[2rem] relative">
          <div
            className="absolute flex text-transparent items-center justify-center
                          h-full py-[1rem] font-fredoka rounded-[2rem] backdrop-blur-sm
                          text-[12px] lg:text-[16px] space-x-4 md:space-x-4 lg:space-x-6 px-[1rem] md:px-[1rem] lg:px-[1.5rem]"
            style={{
              backgroundColor: "rgba(17, 24, 39, 0.5)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          >
            <div className="">Beranda</div>
            <div className="">Tentang Kami</div>
            <div className="">Berita</div>
            <div className="">Kontak</div>
          </div>

          <div
            className="z-40 flex text-white-1 items-center justify-center h-full py-[1rem] font-fredoka
                          space-x-4 md:space-x-4 lg:space-x-6 text-[12px] lg:text-[16px] px-[1rem] md:px-[1rem] lg:px-[1.5rem]"
          >
            <div className="hover:text-dark transition-colors">
              <a href="/" className="">
                Beranda
              </a>
            </div>
            <div className="hover:text-dark transition-colors">
              <a href="/tentang-kami" className="">
                Tentang Kami
              </a>
            </div>
            <div className="hover:text-dark transition-colors">
              <a href="/berita" className="">
                Berita
              </a>
            </div>
            <div className="hover:text-dark transition-colors">
              <a href="/kontak" className="">
                Kontak
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar (below md) */}
      <div className="md:hidden z-30 w-full flex flex-row items-center justify-between sticky top-0">
        <div
          className="z-50 backdrop-blur-sm py-4 px-4 flex flex-row w-full justify-between"
          style={{
            backgroundColor: "rgba(17, 24, 39, 0.5)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          }}
        >
          <div className="flex z-50 items-center justify-start">
            <img src={Logo} className="h-[3rem]" alt="Logo"></img>
            <div className="ml-[1rem] my-auto font-troy">
              <span className="z-40 text-[24px] text-green-6 items-center justify-center transition-colors font-troy [text-shadow:_-1px_-1px_0_#598972,1px_-1px_0_#598972,_-1px_1px_0_#598972,1px_1px_0_#598972]">
                LONTONG
              </span>
              <span className="z-40 text-[18px] text-brown-7 items-center justify-center transition-colors font-troy [text-shadow:_-1px_-1px_0_#804a08,1px_-1px_0_#804a08,_-1px_1px_0_#804a08,1px_1px_0_#804a08]">
                #KU
              </span>
            </div>
          </div>

          <button
            onClick={toggleMenu}
            className="pr-[1rem] z-50 focus:outline-none relative w-8 h-[3rem] items-center"
            aria-label="Toggle menu"
          >
            <div
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="space-y-2">
                <div className="w-8 h-1 bg-white rounded-full transition-all duration-300"></div>
                <div className="w-8 h-1 bg-white rounded-full transition-all duration-300"></div>
                <div className="w-8 h-1 bg-white rounded-full transition-all duration-300"></div>
              </div>
            </div>

            <div
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                isMenuOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="text-white text-[36px] transition-all duration-300">
                ×
              </div>
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Semi-transparent green overlay */}
          <div
            className={`absolute inset-0 bg-gray-700 transition-opacity duration-300 ${
              isMenuOpen ? "opacity-70" : "opacity-0"
            }`}
            onClick={toggleMenu}
          ></div>

          {/* Navigation box with animation */}
          <div
            className={`absolute top-0 left-0 right-0 z-50 mt-[6rem] mx-[1rem] rounded-[1.5rem] px-4 py-8 shadow-lg transform backdrop-blur-sm
                        transition-all duration-300 ease-in-out ${
                          isMenuOpen
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-full opacity-0"
                        }`}
            style={{
              backgroundColor: "rgba(17, 24, 39, 0.5)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          >
            <div className="flex flex-col space-y-6 text-center font-fredoka">
              <a
                href="/"
                className="text-white text-xl py-2 hover:text-green-3 transition-colors border-b-1 border-b-gray-700"
                onClick={toggleMenu}
              >
                Beranda
              </a>
              <a
                href="/tentang-kami"
                className="text-white text-xl py-2 hover:text-green-3 transition-colors border-b-1 border-b-gray-700"
                onClick={toggleMenu}
              >
                Tentang Kami
              </a>
              <a
                href="/berita"
                className="text-white text-xl py-2 hover:text-green-3 transition-colors border-b-1 border-b-gray-700"
                onClick={toggleMenu}
              >
                Berita
              </a>
              <a
                href="/kontak"
                className="text-white text-xl py-2 hover:text-green-3 transition-colors border-b-1 border-b-gray-700"
                onClick={toggleMenu}
              >
                Kontak
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;