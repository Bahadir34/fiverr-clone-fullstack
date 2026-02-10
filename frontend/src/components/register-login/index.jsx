import { useMemo, useRef } from "react";
import { countries } from "../../utils/constants";
import api from "../../api";
import { useDispatch } from "react-redux";
import { addUser } from "../../redux/slices/userSlice";

const RegisterLogin = ({ signUp, setSignup, setOpen }) => {
  const checkbox = useRef();
  const dispatch = useDispatch();

  const countriesData = useMemo(() => {
    return countries;       
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    if (signUp) {
      if (user.isSeller) {
        user.isSeller = true;
      } else {
        user.isSeller = false;
      }
      api
        .post("/auth/register", user)
        .then((res) => {
          dispatch(addUser(res.data.createdUser));
          localStorage.setItem("user", JSON.stringify(res.data.createdUser));
          setOpen(false);
          console.log(res.data);
        })
        .catch((err) => console.log(err));
    } else {
      api
        .post("/auth/login", user)
        .then((res) => {
          dispatch(addUser(res.data.user));
          localStorage.setItem("user", JSON.stringify(res.data.user));
          setOpen(false);
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target.classList.contains("outside")) setOpen(false);
      }}
      className="fixed inset-0 backdrop-blur-xs outside bg-zinc-500/50 outside block z-50 "
    >
      <div className="max-w-[800px] transform translate-y-[calc(50%-80px)] mx-auto bg-white flex shadow-[0_0_5px_rgba(0,0,0,.3)] rounded-bl-lg rounded-tl-lg rounded-lg animate-sideIn m-5   ">
        <div className="flex-1  rounded-bl-lg rounded-tl-lg max-md:hidden    ">
          <img
            src="/login-register/login-register.webp"
            alt=""
            className="object-contain rounded-bl-lg rounded-tl-lg"
          />
        </div>

        <div className="flex-1 flex flex-col max-md:items-center  bg-white">
          <div className="p-5   bg-white  ">
            <h1 className="  font-semibold text-2xl">
              {signUp ? "Create an account" : "Sign in to your account"}
            </h1>

            <span className="mt-3">
              {signUp ? "Log in your account! " : "Do not have an account? "}
              <span
                onClick={() => {
                  setSignup(!signUp);
                }}
                className="underline cursor-pointer"
              >
                Join here!
              </span>
            </span>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 mt-6 flex flex-col"
            >
              {signUp ? (
                <div className="relative flex flex-col">
                  <input
                    name="username"
                    id="username"
                    type="text"
                    placeholder=" "
                    className="outline-none border border-zinc-500/50 px-4 py-2 rounded-xl peer w-100"
                  />
                  <label
                    htmlFor="email"
                    className="absolute text-sm text-zinc-400 translate-y-[-50%] left-3 peer-focus:top-0 peer-focus:text-sm peer-focus:text-zinc-400 peer-placeholder-shown:top-[50%] peer-placeholder-shown:translate-y-[-50%] peer-placeholder-shown:text-md peer-placeholder-shown:text-zinc-900 top-0 transition-all duration-300 bg-white px-1"
                  >
                    Username
                  </label>
                </div>
              ) : null}

              <div className="relative  flex flex-col ">
                <input
                  name="email"
                  id="email"
                  type="email"
                  placeholder=" "
                  className="outline-none border border-zinc-500/50 px-4 py-2 rounded-xl peer "
                />
                <label
                  htmlFor="email"
                  className="absolute text-sm text-zinc-400 translate-y-[-50%] left-3 peer-focus:top-0 peer-focus:text-sm peer-focus:text-zinc-400 peer-placeholder-shown:top-[50%] peer-placeholder-shown:translate-y-[-50%] peer-placeholder-shown:text-md peer-placeholder-shown:text-zinc-900 top-0 transition-all duration-300 bg-white px-1"
                >
                  Email
                </label>
              </div>
              <div className="relative mt-3 flex flex-col">
                <input
                  autoComplete="off"
                  name="password"
                  id="password"
                  type="password"
                  placeholder=" "
                  className="outline-none border border-zinc-500/50 px-4 py-2 rounded-xl peer "
                />
                <label
                  htmlFor="password"
                  className="absolute   text-sm text-zinc-400 translate-y-[-50%] left-3 peer-focus:top-0 peer-focus:text-sm peer-focus:text-zinc-400 peer-placeholder-shown:top-[50%] peer-placeholder-shown:translate-y-[-50%] peer-placeholder-shown:text-md peer-placeholder-shown:text-zinc-900 top-0 transition-all duration-300 bg-white px-1"
                >
                  Password
                </label>
              </div>

              {signUp ? (
                <div>
                  <div className="relative mt-3">
                    <select
                      name="country"
                      required
                      className="outline-none border border-zinc-500/50 px-4 py-2 rounded-xl peer w-100"
                    >
                      <option value="" disabled selected hidden></option>

                      {countriesData.map((country, key) => (
                        <option value={country.name} key={key}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                    <label
                      htmlFor="Country"
                      className="absolute text-sm top-[50%] translate-y-[-50%] text-zinc-800 left-3 peer-focus:top-0 peer-focus:text-sm peer-focus:text-zinc-400 peer-valid:top-0 peer-valid:text-zinc-400   transition-all duration-300 bg-white px-1"
                    >
                      Country
                    </label>
                  </div>
                  <div className="mt-5 flex items-center gap-5">
                    <label htmlFor="seller">
                      I want to create a seller account
                    </label>
                    <input
                      name="isSeller"
                      ref={checkbox}
                      id="seller"
                      type="checkbox"
                      className="peer hidden"
                    />
                    <div
                      onClick={() => checkbox.current.click()}
                      className="w-13 h-6 bg-red-400 rounded-full relative after:absolute after:size-5 after:bg-white after:top-[50%] after:translate-[-50%] after:left-3 after:rounded-full peer-checked:bg-green-500 peer-checked:after:left-10 after:transition-all after:duration-300 transition-all duration-300 cursor-pointer"
                    ></div>
                  </div>
                  <div className="flex items-center justify-center mt-5">
                    <button
                      type="submit"
                      className="w-100 border py-2 rounded-lg"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center mt-5">
                    <button
                      type="submit"
                      className="w-100 border py-2 rounded-lg"
                    >
                      Continue
                    </button>
                  </div>
                  <div className="w-[90%] h-[1px] bg-zinc-300 mt-10 mx-auto relative">
                    <span className="absolute top-[50%] left-[50%] translate-[-50%] bg-white p-3 text-zinc-500 text-xs ">
                      OR
                    </span>
                  </div>
                  <div className="flex justify-center mt-7 gap-5 w-100">
                    {/* apple */}
                    <button className="flex-1 flex gap-x-5  border border-zinc-500/50 px-3 py-1 rounded-lg cursor-pointer">
                      <img
                        src="/login-register/apple-icon.png"
                        alt="apple-icon"
                        width={20}
                        className="object-contain"
                      />
                      <p className="my-auto"> Apple</p>
                    </button>

                    {/* google */}
                    <button className="flex-1 flex gap-x-5  border border-zinc-500/50 px-3 py-1 rounded-lg cursor-pointer">
                      <img
                        src="/login-register/google-icon.png"
                        alt="google-icon"
                        width={20}
                        className="object-contain"
                      />
                      <p className="my-auto"> Google</p>
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="mt-auto">
              <p className="text-sm text-zinc-500/70">
                By joining, you agree to the Fiverr Terms of Service and to
                occasionally receive emails from us. Please read our Privacy
                Policy to learn how we use your personal data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterLogin;
