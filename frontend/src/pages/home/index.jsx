import Hero from "../../components/hero";
import Info from "../../components/info";
import Services from "../../components/services";

const Home = () => {
  return (
    <div className="min-w-full min-h-full  flex flex-col">
      <Hero />
      <Services />
      <Info />
    </div>
  );
};

export default Home;
