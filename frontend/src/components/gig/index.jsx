import { EyeIcon, Star, StarIcon, Trash } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
import { useState } from "react";

const Gig = ({ gig, expand }) => {
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get rating (assuming it exists, or use a default like 4.6)
  const rating = gig.rating || 5;
  const maxRating = 5;
  const percentage = (rating / maxRating) * 100;

  const handleClick = async () => {
    if (!confirm("Silmek istediğinizden emin misiniz?")) return;

    try {
      setIsLoading(true);
      api
        .delete(`/gigs/${gig._id}`)
        .then((res) => {
          console.log("Ürün başarıyla silindi.");
          navigate("/detail");
        })
        .catch((err) => {
          console.log("Ürün silinirken hata oluştu.", err);
          setError(err);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } catch (error) {}
  };

  return (
    <Link
      to={`/gig/${gig._id}`}
      state={{ gig: gig }}
      className="min-h-[200px] shadow-md mt-3 rounded-lg "
    >
      <div className="w-full h-50">
        <img
          src={gig.coverImage}
          alt={gig.title}
          className="w-full h-full object-cover rounded-t-lg"
        />
      </div>
      <div className="mt-5 p-3">
        <div className="flex justify-between items-center">
          <div className="flex flex-1 items-center  gap-2   size-8">
            <img
              src={gig.user.photo}
              alt={gig.user.username}
              className="  w-10 h-10 rounded-full object-cover"
            />
            <p className="text-sm">{gig.user.username}</p>
          </div>
          <div className="flex items-center gap-1">
            <EyeIcon className="text-zinc-400 size-4" />
            <span>{gig.packageRevisions}</span>
          </div>
        </div>

        <div className="mt-3 mr-5">
          <p className="line-clamp-1">{gig.description}</p>
        </div>

        <div className="mt-3 flex items-center gap-1 ">
          <div
            style={{
              "--percentage": `${((80 * percentage) / 100).toFixed(0)}px`,
              "--star-color": "#FFD41D",
              "--star-bg-color": "#eee",
            }}
            className="before:content-['★★★★★'] before:block before:bg-[linear-gradient(90deg,var(--star-color)_0%,var(--star-color)_var(--percentage),var(--star-bg-color)_var(--percentage),var(--star-bg-color)_100%)] before:bg-clip-text before:text-transparent before:text-[16px]"
          ></div>

          <span className="text-sm text-zinc-400">({gig.reviewCount})</span>
        </div>
        <div className="mt-3 flex justify-between items-center">
          <span className="font-bold">
            From ${gig.packagePrice.toLocaleString()}
          </span>
          {expand && (
            <button
              onClick={handleClick}
              className="text-red-300 border border-red-300 px-3 py-1 rounded-md hover:text-red-600 hover:border-red-600 transition cursor-pointer"
            >
              <Trash size={16} />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default Gig;
