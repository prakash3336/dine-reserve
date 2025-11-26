import RestaurantCard from "./RestaurantCard";
import img1 from "../assets/image1.png";
import img2 from "../assets/image2.png";
import img3 from "../assets/image3.png";

const restaurants = [
  { id: 1, name: "Spice Garden", address: "123 Main St", phoneNumber: "9876543210", cuisine: "Indian", image: img1 },
  { id: 2, name: "Ocean Breeze", address: "45 Beach Rd", phoneNumber: "9123456780", cuisine: "Seafood", image: img2 },
  { id: 3, name: "Pizza House", address: "99 Park Ave", phoneNumber: "9988776655", cuisine: "Italian", image: img3 },
];

function RestaurantList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {restaurants.map((rest) => (
        <RestaurantCard key={rest.id} restaurant={rest} />
      ))}
    </div>
  );
}

export default RestaurantList;
