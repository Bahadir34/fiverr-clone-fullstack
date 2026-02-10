import React from "react";
import { services } from "../../utils/services";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div className="lg:flex  lg:items-center lg:justify-center lg:flex-wrap gap-10  mt-10  grid sm:grid-cols-3  grid-cols-1">
      {services.map((service, index) => (
        <Link
          to={`/detail?category=${service.link}`}
          key={index}
          className="relative w-full h-[120px] sm:w-[130px]
          sm:h-[130px] flex flex-col items-start justify-evenly shadow-[0_0_10px_rgba(0,0,0,.3)] p-3 rounded-lg max-lg:m-auto group  transition duration-500"
        >
          <div>{service.icon}</div>
          <p>{service.title}</p>
          <div className="  absolute w-[70px] h-[70px] bg-green-200  top-[50%] left-[50%] transform -translate-y-[50%] -translate-x-[50%] rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-500 -z-1"></div>
        </Link>
      ))}
    </div>
  );
};

export default Services;
