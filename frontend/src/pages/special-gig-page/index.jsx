import React from "react";
import { useLocation } from "react-router-dom";
import { FaArrowRight, FaChevronDown, FaStar } from "react-icons/fa";
import { RiRecycleLine } from "react-icons/ri";
import { GrStatusGood } from "react-icons/gr";
import { useState } from "react";
import { LucideClock4 } from "lucide-react";

const SpecialGigPage = () => {
  const { state } = useLocation();
  const gig = state.gig;
  const [selectedImage, setSelectedImage] = useState(gig.images[0]);

  const rating = gig.rating || 5;
  const maxRating = 5;
  const percentage = (rating / maxRating) * 100;

  return (
    <div className="max-w-[1400px] mx-auto  ">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className=" ">
          <h2 className="font-semibold text-2xl">{gig.title}</h2>
          <div className="flex gap-3 mt-5 flex-1">
            <div className="w-15 h-15 overflow-hidden rounded-full">
              <img
                src={gig.coverImage}
                alt="profile-picture"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p>{gig.user.username}</p>
              <div className="flex gap-3 items-center">
                <div
                  style={{
                    "--percentage": `${((80 * percentage) / 100).toFixed(0)}px`,
                    "--star-color": "#FFD41D",
                    "--star-bg-color": "#eee",
                  }}
                  className="before:content-['★★★★★'] before:block before:bg-[linear-gradient(90deg,var(--star-color)_0%,var(--star-color)_var(--percentage),var(--star-bg-color)_var(--percentage),var(--star-bg-color)_100%)] before:bg-clip-text before:text-transparent before:text-[16px]"
                ></div>

                <span className="text-[12px] text-zinc-400">
                  ({gig.packageRevisions} Reviews )
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 mt-5">
            <img
              src={selectedImage}
              className="w-full h-[300px] object-cover"
              alt=""
            />
            <div className="flex gap-3 h-[100px]">
              {gig.images.map((image, index) => {
                console.log(selectedImage == image);
                return (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedImage(image);
                    }}
                    className="w-1/4 h-full object-cover relative mt-5"
                  >
                    <img
                      src={image}
                      alt={`gig-image-${index}`}
                      className="w-full h-full  object-cover cursor-pointer"
                    />
                    <div
                      className={`  absolute  inset-0  z-10  hover:bg-transparent transition duration-300 cursor-pointer ${
                        image === selectedImage
                          ? "bg-transparent border-2 border-zinc-800"
                          : "bg-zinc-900/40"
                      }`}
                    ></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className=" ">
          <div className="sm:w-full   md:w-[400px] mx-auto p-5   shadow-xl flex flex-col gap-5 rounded-lg">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-2xl">Temel</h3>
              <p className="font-semibold text-[20px]">{gig.packagePrice}₺</p>
            </div>
            <p className="text-zinc-500">
              Taban pakettir. Temel özellikler içerir.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <LucideClock4 size={24} />
                <span className="font-semibold">
                  {gig.packageDuration} günde teslimat
                </span>
              </div>
              <div className="flex items-center gap-1">
                <RiRecycleLine size={24} />
                <span className="font-semibold">
                  {gig.packageRevisions} revizyon hakkı
                </span>
              </div>
            </div>
            <div>
              {gig.packageFeatures.map((item, index) => {
                return (
                  <div
                    className="flex gap-2 items-center text-zinc-600"
                    key={index}
                  >
                    <GrStatusGood />
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
            <button className="border-none bg-zinc-800 py-2 px-5 rounded-lg text-zinc-100 flex items-center cursor-pointer">
              <span className="flex-1">Devam Et</span>
              <FaArrowRight />
            </button>
            <button className=" border    border-zinc-400 py-2 px-5 rounded-lg   flex justify-center gap-2 items-center cursor-pointer">
              <span className=" ">İletişime Geç</span>
              <FaChevronDown />
            </button>
          </div>
        </div>
        <div className="w-full  border border-zinc-400/50 rounded-md p-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-center">
              <div className="flex-3">
                <p className="text-zinc-400">Ülke</p>
                <p className="font-semibold text-zinc-700">
                  {gig.user.country}
                </p>
              </div>
              <div className="flex-2">
                <p className="text-zinc-400">Katılma Tarihi</p>
                <p className="font-semibold text-zinc-700">
                  {new Date(gig.user.createdAt).toLocaleDateString("tr", {
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-3">
                <p className="text-zinc-400">Ortalam Dönüş Süresi</p>
                <p className="font-semibold text-zinc-700">1 saat</p>
              </div>
              <div className="flex-2">
                <p className="text-zinc-400">Son İş Tarihi</p>
                <p className="font-semibold text-zinc-700">9 saat önce</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-zinc-400">Diller</p>
              <p className="font-semibold text-zinc-700">Türkçe, İngilizce</p>
            </div>
          </div>
          <div className="h-[1px] w-[100%] bg-zinc-400/50 mx-auto my-5"></div>
          <p className="text-zinc-500">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum
            saepe esse debitis quas quasi quod dolorum nihil officia aliquid
            ipsam veritatis aut iste, ut molestias optio eaque officiis, sequi
            laudantium.
          </p>
          <p className="text-zinc-500">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptas
            ea ex vero saepe fuga quod culpa. Sapiente doloremque incidunt
            atque, obcaecati sit nulla dignissimos reiciendis perferendis
            repellat ipsam laudantium magnam!
          </p>
        </div>
      </div>
    </div>
  );
};

export default SpecialGigPage;
