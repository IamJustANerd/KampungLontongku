import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { beritaCardData } from "../constant/berita/cardData";
import { Title, Meta } from "react-head";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const newsItem = beritaCardData.find((item) => item.id === id);

  useEffect(() => {
    if (!newsItem) {
      navigate("/error");
    }
  }, [newsItem, navigate]);

  if (!newsItem) return null;

  return (
    <>
      <Title>{newsItem?.title || "Berita"} | Kampung Lontongku</Title>
      <Meta
        name="description"
        content={"Baca berita terbaru dari Kampung Lontongku"}
      />
      <Meta property="og:title" content={newsItem?.title} />
      <Meta
        property="og:description"
        content={"Baca berita terbaru dari Kampung Lontongku"}
      />
      <Meta property="og:image" content={newsItem?.dokumentasi[0]} />
      <div className="bg-white-1 min-h-screen">
        <NavBar />

        {/* Thumbnail Image */}
        <div className="absolute top-0 w-full h-[50vh] overflow-hidden">
          <img
            src={newsItem.thumbnail}
            alt={newsItem.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-[45vh] px-[1rem] md:px-[2rem] text-justify">
          {/* News Header */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {newsItem.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs font-fredoka bg-green-1 text-white px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-[32px] md:text-[48px] font-troy text-green-1 mb-4">
              {newsItem.title}
            </h1>

            <div className="flex items-center mb-6">
              {newsItem.authorImg && (
                <img
                  src={newsItem.authorImg}
                  alt={newsItem.author}
                  className="w-10 h-10 rounded-full mr-3 object-cover"
                />
              )}
              <div>
                <p className="text-sm font-fredoka text-green-1">
                  {newsItem.author}
                </p>
                <p className="text-xs text-green-3">
                  {newsItem.date.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Content Text */}
          <div className="max-w-none">
            {newsItem.contentText.map((paragraph, index) => (
              <p
                key={index}
                className="mb-4 text-green-1 text-[16px] md:text-[20px] lg:text-[24px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Dokumentasi Gallery */}
          {newsItem.dokumentasi.length > 0 && (
            <div className="mt-[1rem] md:mt-[2rem] mb-[1rem] md:mb-[2rem]">
              <h2 className="text-[32px] md:text-[48px] font-troy text-green-1 mb-[1rem] md:mb-[2rem]">
                Dokumentasi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1rem] md:gap-[2rem]">
                {newsItem.dokumentasi.map((image, index) => (
                  <div key={index} className="rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`Dokumentasi ${index + 1}`}
                      className="w-full h-48 md:h-[16rem] object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Back button */}
        <a href="/berita">
          <div className="relative ml-[1rem] md:ml-[2rem] text-[14px] md:text-[16px] lg:text-[24px] w-fit h-[2rem] md:h-[3rem] mt-4 mb-[1rem] md:mb-[2rem] rounded-[2rem] overflow-hidden group">
            <div className="absolute inset-0 bg-green-2 transition-all duration-500 before:absolute before:inset-0 before:w-0 before:bg-green-1 before:transition-all before:duration-500 group-hover:before:w-full"></div>
            <div className="relative flex items-center justify-center text-white px-[1rem] py-[6px] font-fredoka h-full">
              <p>Kembali</p>

              <svg
                className="w-6 h-4 opacity-30 text-white ml-[1rem]"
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

        <Footer />
      </div>
    </>
  );
}
