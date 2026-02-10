import React, { useState } from "react";
import { footerLinks, inputs } from "../../utils/constants";
import Input from "../../components/input/input";
import api from "../../api";
import { Navigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { services } from "../../utils/services";

const Create = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    console.dir(e.target);
    e.preventDefault();
    // inputlardaki verileri almak icin formdata kullanalim
    const data = new FormData(e.target);
    console.log(data);
    data.append("user", JSON.parse(localStorage.getItem("user"))._id);
    data.append("reviewCount", 45);
    data.append("rating", (Math.random() * 5).toFixed(2));
    setIsLoading(true);
    const res = await api
      .post(`/gigs`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((ans) => {
        return <Navigate to={"/detail"} state={{ expand }} />;
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div>
      <h1 className="text-4xl font-semibold mb-10">Create New Gig</h1>
      <form
        onSubmit={handleSubmit}
        action=""
        className="max-w-[1000px] p-5 mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-3 w-full ">
          {inputs.map((input, key) => (
            <Input {...input} />
          ))}
          <div className="relative mt-3">
            <select
              name="category"
              required
              className="outline-none border border-zinc-500/50 px-4 py-2 rounded-xl peer w-full"
            >
              <option value="" disabled selected>
                Select
              </option>

              {services.map((service, key) => (
                <option value={service.link} key={key}>
                  {service.title}
                </option>
              ))}
            </select>
            <label
              htmlFor="Category"
              className="absolute text-sm top-[50%] translate-y-[-50%] text-zinc-800 left-3 peer-focus:top-0 peer-focus:text-sm peer-focus:text-zinc-400 peer-valid:top-0 peer-valid:text-zinc-400   transition-all duration-300 bg-white px-1"
            >
              Category
            </label>
          </div>
        </div>
        <button
          disabled={isLoading}
          className="w-full px-4 py-2 mt-5 bg-green-500 rounded-md text-white hover:bg-green-600 transition duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? (
            <Loader className="animate-spin text-xl text-white mx-auto" />
          ) : (
            "Create"
          )}
        </button>
      </form>
    </div>
  );
};

export default Create;
