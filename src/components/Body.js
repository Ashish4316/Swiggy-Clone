import RestroantCard from "./RestroantCard";
import { useState, useEffect} from "react";
import Shimmer  from "./Shimmer";
import { Link } from "react-router-dom";
const Body = () => {
    const [listOfRestaurant,setlistofRestaurant] = useState([]);
    console.log(listOfRestaurant);
    const [filteredListOfRestro,setFilterListOfRestro] = useState([]);
    const [searchText,setsearchText] = useState("");
    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=31.2668695&lng=75.70225669999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        setlistofRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilterListOfRestro(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }
    useEffect(() => {
        fetchData();
    }, []);
    if(listOfRestaurant.length === 0){
        return <Shimmer/>
    }
return(
    <div className="body">
        <div className="filter flex">
            <div className = "m-4 p-4">
            <input type="text" className="border border-solid border-black" 
            value = {searchText}
            onChange={(e) => {
                setsearchText(e.target.value);
            }}/>
            <button className = "px-4 py-2 bg-green-100 m-4 rounded-lg"
                onClick={() => {
                    setFilterListOfRestro(listOfRestaurant.filter((res) => {
                        return res.info.name.toLowerCase().includes(searchText.toLowerCase());
                    }))
                    
                }}
                >
            Search
            </button>
            </div>
            <div className = "m-4 p-4 flex items-center">
            <button 
            className = "px-4 py-2 bg-gray-100 rounded-lg" 
            onClick = {() => {
                setFilterListOfRestro(
                    listOfRestaurant.filter((res) => res.info.avgRating >= 4.5)
                );
            }}>
            Top Rated Restaurants</button>

            </div>
        </div>
        <div className = "flex flex-wrap gap-6">
            {
            filteredListOfRestro.map((restaurant) => 
            <Link key = {restaurant.info.id} to = {"restaurant/" + restaurant.info.id}><RestroantCard  resData = {restaurant}/></Link>)
            }
        </div>
    </div>
)
};
export default Body;