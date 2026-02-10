import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/home";
import Header from "./components/header";
import Detail from "./pages/detail";
import Search from "./pages/search";
import Create from "./pages/create";
import Footer from "./components/footer";
import SpecialGigPage from "./pages/special-gig-page";
import ScrollToTop from "./utils/scroll-to-top";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col w-full   ">
        <Header />
        <main className=" w-screen   min-h-[calc(100vh-150px)] p-2 sm:p-5 md:p-10 lg:p-15 xl:p-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail" element={<Detail />} />
            <Route path="/search" element={<Search />} />
            <Route path="/gig/:id" element={<SpecialGigPage />} />
            <Route path="/create" element={<Create />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
