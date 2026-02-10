import { useMemo, useRef, useState } from "react";
import User from "../user";
import { SearchNormal1 } from "iconsax-reactjs";
import { countries } from "../../utils/constants";
import RegisterLogin from "../register-login";
import { useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const Header = () => {
  const { userData } = useSelector((store) => store.userReducer);
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();

  // Objectin key lerinden bir dizi uretir
  const isUserExist =
    Boolean(Object.keys(userData).length) ||
    Boolean(JSON.parse(localStorage.getItem("user")));
  const [open, setOpen] = useState(true);
  const [signup, setSignup] = useState(false);

  const checkbox = useRef();

  const countriesData = useMemo(() => {
    return countries;
  }, []);

  const handleSubmit = (e) => {
    if (e.target[0].value === "") return;

    e.preventDefault();
    setParams({
      search: e.target[0].value.trim(),
    });
    navigate(`/search?search=${e.target[0].value.trim()}`);
  };

  return (
    <div className="h-20 bg-gray-50 shadow-xl">
      <div className="max-w-[1400px] m-auto flex items-center justify-between h-full px-[32px]">
        {/* logo */}
        <Link to={"/"}>
          <img src="/logo/fiverr.png" alt="fiverr-logo" width={89} />
        </Link>

        {/* search input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center justify-center w-[50%] max-w-[500px] relative max-md:hidden"
        >
          <input
            placeholder="Search services..."
            type="search"
            className="w-full border border-zinc-800/60 rounded-lg py-2 px-3 text-zinc-800 outline-none   cursor-pointer placeholder:text-gray-300"
          />
          <button className="absolute right-3">
            <SearchNormal1 size="22" color="#242424" className="text-znc-800" />
          </button>
        </form>

        {/* login side */}
        <div>
          {isUserExist ? (
            <User />
          ) : (
            <button
              onClick={() => {
                setOpen(!open);
                setSignup(false);
              }}
              className="bg-transparent text-zinc-800 border border-zinc-800 px-4 py-2 rounded-md cursor-pointer"
            >
              Login
            </button>
          )}
        </div>
      </div>
      {open && !isUserExist ? (
        <RegisterLogin
          signUp={signup}
          setSignup={setSignup}
          setOpen={setOpen}
        />
      ) : null}
    </div>
  );
};

export default Header;
