export default function Home() {
  return (
    <>
      <div className="bg-red-1 select-none">
        <div className="relative flex flex-col h-full w-full">
          <div className="flex flex-col h-screen w-full items-baseline md:items-center justify-center text-white px-[1rem] md:px-[2rem] text-justify md:text-center">
            <div className="font-troy w-full text-[64px] md:text-[64px] lg:text-[112px] leading-[0.8] md:leading-[0.8] lg:leading-[0.8] ">
              404
            </div>
            <div className="font-fredoka w-full text-[14px] md:text-[24px] lg:text-[64px]">
              WADUH! HALAMAN INI TIDAK DITEMUKAN...
            </div>
            <div className="font-fredoka w-full mt-1 md:mt-0 text-[10px] md:text-[14px] lg:text-[24px]">
              Maaf ya, halaman yang kamu cari tidak tersedia. Untuk sekarang, mohon kembali ke halaman utama ya~
            </div>
            <a href="/">
              <div className="relative text-[12px] md:text-[16px] lg:text-[24px] w-fit h-[1.5rem] md:h-[2rem] lg:h-[3rem] mt-2 md:mt-4 rounded-[2rem] overflow-hidden group">
                <div className="absolute inset-0 bg-white transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-white-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
                <div className="relative flex items-center justify-center text-white px-[1rem] py-[6px] font-fredoka h-full">            
                  <p className="text-red-1">Beranda</p>
                  
                  <svg
                    className="w-6 h-4 opacity-30 text-gray-2 ml-[1rem]"
                      viewBox="0 0 26 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M5.5 6L23.5 6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
                    <path d="M19 1.5L23.5 6L19 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 1.5L14.5 6L10 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1 1.5L5.5 6L1 10.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
