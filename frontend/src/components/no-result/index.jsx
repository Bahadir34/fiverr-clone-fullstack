import { NoteFavorite } from "iconsax-reactjs";
import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const NoResult = () => {
  return (
    <div className="absolute top-2/5 left-1/2 transform -translate-1/2   w-full">
      <div className=" flex flex-col items-center justify-center gap-3 w-full p-5">
        <h2 className="text-center font-semibold text-[20px]  w-full   md:w-[300px]">
          We couldn't find any services that match your search
        </h2>
        <p className="text-md text-zinc-400 tracking-wider font-light">
          Try another keyword to optimize your search.
        </p>
        <div className="my-10 h-[0.1px]   bg-zinc-300 relative w-full md:w-[600px]">
          <span className="absolute top-1/2 left-1/2 transform -translate-1/2 bg-white p-2 text-sm text-zinc-400">
            Or
          </span>
        </div>
        <p className="text-[18px] text-zinc-600">
          Hire freelance talent by creating a project brief
        </p>

        <div className="mt-5 flex gap-2 items-start justify-center bg-linear-to-r from-white to-yellow-50/90 border border-zinc-300 p-5 rounded-lg">
          <div className="">
            <div className="flex items-center  gap-2 mb-3">
              <h3 className="font-semibold text-[18px] ">
                Post a project brief
              </h3>
              <span className="py-0.5 px-1.5 text-sm bg-blue-900 text-white rounded-md">
                Beta
              </span>
            </div>
            <p className="text-zinc-600  font-light text-sm mb-3">
              Describe your project needs and choose from a shortlist of offers.
            </p>
            <Link
              to={"/"}
              className="underline text-zinc-600 flex items-center gap-2 "
            >
              <span>Go to Home and discover.</span> <ArrowRight size={20} />
            </Link>
          </div>
          <div>
            <span>
              <NoteFavorite className="size-10 text-yellow-600" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoResult;
