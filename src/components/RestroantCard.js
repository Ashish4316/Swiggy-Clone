import { food_logo } from "../utils/image";


const RestroantCard = ({resData}) => {
    if (!resData?.info) return null;
    
    const {
        cloudinaryImageId,
        name = "Unknown",
        areaName = "Unknown area",
        avgRating = 0,
        cuisines = [],
        costForTwo = "₹200 for two",
        deliveryTime = "20-30 mins",
    } = resData.info;

    return (
        <div className="m-4 p-4 w-[250px] rounded-lg bg-gray-100 hover:bg-gray-300" >
            <img 
                className="food-img rounded-lg" 
                src={food_logo + (cloudinaryImageId || "default_image_id")}
                alt={name}
            />
            <h3 className = "font-bold py-4 text-lg">{name}</h3>
            <h4>{cuisines.join(", ")}</h4>
            <h4>⭐ {avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>⌚ {deliveryTime}</h4>
            <h4>{areaName}</h4>
        </div>
    );
};
export default RestroantCard;