import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../api";
import { useState } from "react";
import { ArrowBigRight, ArrowRight, Loader, Loader2 } from "lucide-react";
import Gig from "../../components/gig";
import { NoteFavorite } from "iconsax-reactjs";
import NoResult from "../../components/no-result";

const Search = () => {
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [gigs, setGigs] = useState([]);

  useEffect(() => {
    searchGigs();
  }, [searchParams.get("search")]);

  const searchGigs = async () => {
    const searchParam = searchParams.get("search");
    setIsLoading(true);
    api
      .get("gigs/get-gigs", {
        params: {
          search: searchParam,
        },
      })
      .then((res) => {
        setError(null);
        setGigs(res.data.data);
      })
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  };
  if (isLoading)
    return <Loader2 className="w-full mx-auto animate-spin size-10" />;

  if (error) {
    if (error.status === 404) {
      return <NoResult />;
    }
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3 md:gap-5 lg:gap-7 xl:gap-10">
      {gigs.map((gig, key) => (
        <Gig gig={gig} key={key} />
      ))}
    </div>
  );
};

export default Search;
Search;
