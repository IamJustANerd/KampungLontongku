import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Logo from "../assets/logo.gif";
import { NewsItem, beritaCardData } from "../constant/berita/cardData";

// Slide 1
import Background1 from "../assets/berita/placeHolder1.jpg";

interface NewsCardProps {
  newsItem: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ newsItem }) => {
  return (
    <div
      className="overflow-hidden h-full flex flex-col border-1 border-yellow-3 px-[1rem] md:px-[2rem]"
      onClick={() => {
        window.location.href = `/news/${newsItem.id}`;
      }}
    >
      {/* Thumbnail */}
      <div className="h-[70%] overflow-hidden mt-[2rem] mb-[2rem] rounded-[8px]">
        <img
          src={newsItem.thumbnail}
          alt={newsItem.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-grow flex flex-col h-[30%] mb-[2rem]">
        {/* Tags */}
        {newsItem.tags && newsItem.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {newsItem.tags.map((tag: string, i: number) => (
              <span
                key={i}
                className="text-xs font-fredoka bg-yellow-3 text-white px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-troy text-yellow-3 mb-2 line-clamp-2">
          {newsItem.title}
        </h3>

        {/* Author and Date */}
        <div className="flex items-center mt-auto pt-4">
          {/* Untuk sementara, image penulis tidak dipakai dulu biar ga berat2 amat */}
          {/* {newsItem.authorImg && (
            <img
              src={newsItem.authorImg}
              alt={newsItem.author}
              className="w-8 h-8 rounded-full mr-3 object-cover"
            />
          )} */}

          <div>
            <p className="text-sm font-fredoka text-yellow-3">
              {newsItem.author}
            </p>
            <p className="text-xs text-gray-500">
              {newsItem.date.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="relative ml-auto w-[6rem] h-[2rem] rounded-[2rem] overflow-hidden group">
            <div className="absolute inset-0 bg-yellow-3 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-brown-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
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
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <>
      <div className="bg-yellow-2 select-none">
        <div className="relative flex flex-col h-full w-full">
          <NavBar />

          {/* Slide 1 - Title + Background Image */}
          {/* Desktop (md ke atas) */}
          <div className="absolute top-0 h-[100vh] hidden md:block">
            <div className="flex flex-row">
              <div className="w-1/2 aspect-square flex flex-col justify-center px-[2rem]">
                {/* Title */}
                <div className="md:text-[32px] lg:text-[40px] xl:text-[64px] font-troy text-yellow-3">
                  <div>BERITA TERBARU</div>
                  <div className="md:text-[36px] lg:text-[36px] xl:text-[48px] font-garamond leading-[1.3] md:leading-[1.2]">
                    dari
                  </div>
                  <div>KAMPUNG</div>
                  <div className="leading-[1.3] md:leading-[1.2]">
                    LONTONGKU
                  </div>
                </div>

                {/* Description */}
                <div className="md:text-[18px] lg:text-[24px] xl:text-[24px] md:mt-[1rem] font-fredoka text-yellow-3 text-justify">
                  Saksikan berbagai kabar hangat dan inspiratif dari Kampung
                  Lontongku—pusat lontong, budaya, dan semangat gotong royong
                </div>
              </div>
              <div className="w-1/2 aspect-square">
                <img src={Background1} className="h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Mobile (md ke bawah) */}
          <div className="absolute top-0 h-[100vh] block md:hidden">
            <div className="flex flex-col h-full">
              <div className="h-1/2 overflow-hidden">
                <img src={Background1} className="w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center px-[1rem] py-[1rem]">
                {/* Title */}
                <div className="text-[40px] font-troy text-yellow-3 text-center">
                  <div>BERITA TERBARU</div>
                  <div className="text-[48px] font-garamond leading-[1.3]">
                    dari
                  </div>
                  <div>KAMPUNG</div>
                  <div className="leading-[1.3]">LONTONGKU</div>
                </div>

                {/* Description */}
                <div className="text-[16px] mt-[1rem] font-fredoka text-yellow-3 text-justify">
                  Saksikan berbagai kabar hangat dan inspiratif dari Kampung
                  Lontongku—pusat lontong, budaya, dan semangat gotong royong
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 - Pilihan berita */}
          <div className="mt-[100vh] md:mt-[60vh] lg:mt-[80vh] xl:mt-[90vh] bg-yellow-2 mb-[1rem] md:mb-[2rem]">
            <div className="xl:mt-[4rem] mx-auto">
              {/* News Cards Grid */}
              <div className="flex flex-wrap">
                {beritaCardData.map((newsItem: NewsItem, index: number) => (
                  <div
                    key={index}
                    className="w-full h-screen md:w-1/2 lg:w-1/3"
                  >
                    <NewsCard newsItem={newsItem} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}
