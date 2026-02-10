import React from "react";
import { useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import api from "../../api";
import { House } from "lucide-react";
import { useState } from "react";
import Gig from "../../components/gig";
import NoResult from "../../components/no-result";

const Detail = () => {
  const [services, setServices] = useState([]);

  const { state } = useLocation();

  const expand = !!state?.expand;

  const [searchParams] = useSearchParams();

  useEffect(() => {
    searchService();
  }, []);

  const searchService = async () => {
    api
      .get("/gigs/get-gigs", {
        params: {
          category: searchParams.get("category"),
        },
      })
      .then((res) => setServices(res.data.data))
      .catch((err) => console.log(err));
  };

  if (services.length === 0) return <NoResult />;

  return (
    <div>
      <div>
        <div className="flex flex-col gap-3">
          <p className="flex items-end gap-5">
            <Link to={"/"}>
              <House />
            </Link>

            <span> / </span>
            <span
              onClick={() => searchService()}
              className="text-md tracking-wider text-zinc-500 cursor-pointer hover:text-zinc-900"
            >
              {searchParams.get("category")}
            </span>
          </p>
          <p className="cursor-default select-none text-sm text-gray-500">
            <span className="font-semibold text-zinc-900 text-md">
              {searchParams.get("category")}
            </span>{" "}
            ile ilgili{" "}
            <span className="font-semibold text-zinc-900 text-md">
              {services.length}
            </span>{" "}
            adet sonuç bulundu
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
          {services.map((service, index) => (
            <Gig gig={service} key={index} expand={expand} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;
