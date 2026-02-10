import { Verify } from "iconsax-reactjs";

const Info = () => {
  return (
    <div className="w-full bg-green-100/50 mt-10 flex items-center flex-col-reverse xl:flex-row rounded-xl">
      {/* left side */}
      <div className="flex-1  p-2 sm:p-5 md:p-10 lg:p-15 xl:p-20">
        <h2 className="text-3xl">
          <span className="font-bold">fiverr</span> pro.
        </h2>
        <h1 className="text-5xl mt-3 font-light">
          The{" "}
          <span className="text-green-400 font-serif font-extralight">
            premium
          </span>{" "}
          freelance solution for bussiness
        </h1>
        <div className="grid grid-cols-2 gap-5 mt-8">
          <div className="flex flex-col gap-2">
            <Verify className="text-green-950" />
            <h3 className="text-xl text-green-950">Dedicated hiring experts</h3>
            <p className="text-sm">
              Count on an account manager to find you the right talent and see
              to your project’s every need.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Verify className="text-green-950" />
            <h3 className="text-xl text-green-950">Dedicated hiring experts</h3>
            <p className="text-sm">
              Count on an account manager to find you the right talent and see
              to your project’s every need.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Verify className="text-green-950" />
            <h3 className="text-xl text-green-950">Dedicated hiring experts</h3>
            <p className="text-sm">
              Count on an account manager to find you the right talent and see
              to your project’s every need.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Verify className="text-green-950" />
            <h3 className="text-xl text-green-950">Dedicated hiring experts</h3>
            <p className="text-sm">
              Count on an account manager to find you the right talent and see
              to your project’s every need.
            </p>
          </div>
        </div>

        <button className="mt-8 px-5 py-3 bg-green-950 text-white rounded-xl hover:opacity-90 cursor-pointer">
          Try Now
        </button>
      </div>

      {/* right side */}
      <div className="flex-1">
        <img
          className="shadow-[inset_0_0_500px_theme(colors.green.50)] object-cover "
          src="https://fiverr-res.cloudinary.com/q_auto,f_auto,w_870,dpr_2.0/v1/attachments/generic_asset/asset/2321104e0c585cceea525419551d3a7c-1721984733469/fiverr-pro_2x.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Info;
