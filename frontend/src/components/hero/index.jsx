import { Search } from "lucide-react";
import React from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    const searchParam = e.target.search.value.trim();

    if (!searchParam) return;

    navigate(`/search?search=${searchParam}`);
  };

  return (
    <div className="w-full h-[400px] bg-green-900 mx-auto mt-5 flex justify-center flex-col rounded-md  ">
      <h1 className="text-white   w-[100%] xl:w-[80%]  font-extralight tracking-normal text-5xl md:text-5xl lg:text-7xl xl:text-8xl text-center md:text-left md:ml-5 p-3 md:p-2 ">
        Our freelancers will take it from here
      </h1>

      <form
        onSubmit={handleSubmit}
        action=""
        className="mx-auto mt-7 bg-white w-[90%] md:w-[70%] lg:w-[50%]   md:mx-10 flex items-center justify-between  rounded-md md:ml-5 p-3 md:p-2 "
      >
        <input
          name="search"
          type="search"
          placeholder="Search in services..."
          className="px-2 flex-1 outline-none"
        />
        <button className="cursor-pointer">
          <Search />
        </button>
      </form>
    </div>
  );
};

export default Hero;
