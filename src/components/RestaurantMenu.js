import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const [resInfo, setResInfo] = useState(null);
  const { resId } = useParams();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(
          "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6139&lng=77.2090&restaurantId=${resId}");
        const json = await response.json();
        setResInfo(json.data);
      } catch (error) {
        console.error("Error fetching menu:", error);
      }
    };

    fetchMenu();
  }, [resId]);

  if (!resInfo) return <Shimmer />;

  const restaurantName =
    resInfo?.cards?.find(
      (card) => card?.card?.card?.info?.name
    )?.card?.card?.info?.name || "Restaurant";

  const sectionItems =
    resInfo?.cards
      ?.find((card) => card?.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards
      ?.flatMap((group) => group?.card?.card?.itemCards || []) || [];

  return (
    <div className="menu">
      <h1>{restaurantName}</h1>
      <h2>Menu</h2>
      <ul>
        {sectionItems.length > 0 ? (
          sectionItems.map((item) => {
            const price =
              (item?.card?.info?.price || item?.card?.info?.defaultPrice || 0) /
              100;
            return (
              <li key={item?.card?.info?.id}>
                {item?.card?.info?.name} - ₹{price}
              </li>
            );
          })
        ) : (
          <li>No items found.</li>
        )}
      </ul>
    </div>
  );
};

export default RestaurantMenu;