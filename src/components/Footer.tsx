import Logo from '../assets/logo.png';

function Footer() {
  return (
    <>
      <footer className="px-4 pt-12 pb-8 bg-white select-none font-fredoka">
        <div className="container flex flex-col justify-between max-w-6xl px-4 mx-auto overflow-hidden lg:flex-row">
          <div className="w-full pl-0 mr-4 text-left lg:w-1/4 sm:text-center sm:pl-0 lg:text-left">
            <a
              href="/"
              className="flex justify-start text-left sm:text-center lg:text-left sm:justify-center lg:justify-start"
            >
              <span className="flex items-start sm:items-center mt-2">
                <img src={Logo}></img>
              </span>
            </a>
            <p className="mt-6 mr-4 text-base text-green-1">
              "Kampung Lontongku – Surga Lontong Nusantara"
            </p>
          </div>
          <div className="block w-full pl-10 mt-6 text-sm lg:w-3/4 sm:flex lg:mt-0 text-green-1">
            <ul className="flex flex-col w-full p-0 font-medium text-left list-none">
              <li className="inline-block px-3 py-2 mt-5 font-bold tracking-wide uppercase md:mt-0">
                Ayo Kunjungi
              </li>
              <li>
                <a
                  href="/"
                  className="inline-block px-3 py-2 no-underline hover:text-green-3"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="/tentangKami"
                  className="inline-block px-3 py-2 no-underline hover:text-green-3"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="/berita"
                  className="inline-block px-3 py-2 no-underline hover:text-green-3"
                >
                  Berita Terbaru
                </a>
              </li>
              <li>
                <a
                  href="/kontak"
                  className="inline-block px-3 py-2 no-underline hover:text-green-3"
                >
                  Hubungi Kami
                </a>
              </li>
            </ul>
            <div className="flex flex-col w-full text-green-1">
              <div className="flex flex-col justify-start">
                <div className="inline-block px-3 py-2 font-bold tracking-wide uppercase md:mt-0">
                  Temukan Kami Di
                </div>
                <div className="flex flex-col mt-2">
                  <div className="flex flex-row">
                    <a
                      className="flex items-center px-3 py-2 no-underline hover:text-green-3"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.instagram.com/kampunglontongku/"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>

                      <p className="items-center flex ml-[1rem]">Kampung Lontongku</p>
                    </a>
                  </div>
                  {/* 
                  <div className="flex flex-row">
                    <a
                      className="flex items-center px-3 py-2 no-underline text-yellow-1 hover:text-yellow-3"
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.instagram.com/yudistiracts.its/"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </a>

                    <p className="items-center flex text-yellow-1">Tim Yudistira Bakti BCA</p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 mt-10 text-center text-green-1">
          © 2025 Kampung Lontongku. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer