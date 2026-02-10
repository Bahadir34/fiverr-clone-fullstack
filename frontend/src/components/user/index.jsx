import { Logout } from "iconsax-reactjs";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api";
import { removeUser } from "../../redux/slices/userSlice";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const User = () => {
  const { userData } = useSelector((store) => store.userReducer);
  const dispatch = useDispatch();

  const userBtnRef = useRef();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkClickEvent = (e) => {
      if (!userBtnRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleNavigate = (e) => {
      setIsOpen(false);
    };

    document.addEventListener("click", checkClickEvent);
    document
      .querySelectorAll("navigate")
      .forEach((item) => item.addEventListener("click", handleNavigate));

    return () => {
      document.removeEventListener("click", checkClickEvent);
    };
  }, []);

  useEffect(() => {
    console.log("merhaba");
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogOut = () => {
    api.post("auth/logout").then(() => {
      dispatch(removeUser());
      localStorage.removeItem("user");
    });
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <button
        ref={userBtnRef}
        onClick={() => setIsOpen(true)}
        className="flex gap-2 items-center justify-center cursor-pointer group relative"
      >
        <img src={userData.photo} alt="profile-picture" width={20} />
        <p className="mt-auto group-hover:underline transition  ">
          {userData.username}
        </p>
        {isOpen && (
          <div className="absolute top-15 left-0 w-fit min-w-[150px] flex flex-col gap-3  p-2  bg-white shadow-md rounded-md">
            <Link
              to={"/create"}
              className="text-left font-light text-zinc-600 hover:text-zinc-900 bg-zinc-50 px-3 py-1 rounded-md hover:bg-zinc-100 transition duration-300"
            >
              İlan Oluştur
            </Link>
            <Link
              to={"/detail"}
              state={{ expand: true }}
              className="text-left font-light text-zinc-600 hover:text-zinc-900 bg-zinc-50 px-3 py-1 rounded-md hover:bg-zinc-100 transition duration-300"
            >
              Ürünlerim
            </Link>
          </div>
        )}
      </button>

      <Logout
        onClick={handleLogOut}
        size="32"
        color="#242424"
        className="cursor-pointer ml-2"
      />
    </div>
  );
};

export default User;
