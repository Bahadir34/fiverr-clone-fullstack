import React from "react";
import { Upload } from "lucide-react";

const Input = ({ label, name, required, type }) => {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm text-zinc-500">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          className="resize-none px-4 py-2 border border-zinc-500 rounded-md outline-none focus:border-blue-700 transition duration-300 "
        />
      ) : type === "file" ? (
        <div>
          <label
            htmlFor={name}
            className="flex flex-col gap-5 items-center justify-center  h-[250px] border border-zinc-500 w-full rounded-md outline-none   focus:border-blue-700 transition duration-300 group"
          >
            <Upload
              size={32}
              className="text-zinc-500 group-hover:text-blue-500 transition duration-500"
            />
            <span className="text-zinc-500 group-hover:text-blue-500 transition duration-500">
              Upload {label}
            </span>
          </label>
          <input
            type="file"
            multiple={name === "images"}
            id={name}
            name={name}
            className="hidden"
          />
        </div>
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          className={`px-4 py-2 border border-zinc-500 rounded-md outline-none   focus:border-blue-700 transition duration-300`}
        />
      )}
    </div>
  );
};

export default Input;
