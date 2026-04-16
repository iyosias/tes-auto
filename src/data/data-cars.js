import { supabaseUrl } from "../services/supabase";

const imageUrl = `${supabaseUrl}/storage/v1/object/public/cars-images/`;

export const cars = [
  {
    id: "001",
    vin: "1HGCM82633A491527",
    make: "Honda",
    model: "Accord",
    year: 2022,
    color: "Silver",
    mileage: 23987,
    price: 18900,
    status: "For Sale",
    image: imageUrl + "car-001.jpg",
  },
  {
    id: "002",
    vin: "2FTRX18W1XCA74839",
    make: "Ford",
    model: "F-150",
    year: 2017,
    color: "Black",
    mileage: 173889,
    price: 68600,
    status: "For Sale",
    image: imageUrl + "car-002.jpg",
  },
  {
    id: "003",
    vin: "3VWFE21C04M000842",
    make: "Volkswagen",
    model: "Jetta",
    year: 2021,
    color: "White",
    mileage: 23887,
    price: 24556,
    status: "Sold",
    image: imageUrl + "car-003.jpg",
  },
  {
    id: "004",
    vin: "1N4AL11D75C109384",
    make: "Nissan",
    model: "Altima",
    year: 2019,
    color: "Silver",
    mileage: 15678,
    price: 19787,
    status: "For Sale",
    image: imageUrl + "car-004.jpg",
  },
  {
    id: "005",
    vin: "5YJSA1E26HF000317",
    make: "Tesla",
    model: "Model S",
    year: 2017,
    color: "Black",
    mileage: 287309,
    price: 32980,
    status: "For Sale",
    image: imageUrl + "car-005.jpg",
  },
  {
    id: "006",
    vin: "JHMCM56557C404921",
    make: "Honda",
    model: "Civic",
    year: 2015,
    color: "Red",
    mileage: 287309,
    price: 14667,
    status: "For Sale",
    image: imageUrl + "car-006.jpg",
  },
  {
    id: "007",
    vin: "1C4RJFBG8FC625914",
    make: "Jeep",
    model: "Grand Cherokee",
    year: 2013,
    color: "Green",
    mileage: 287309,
    price: 12560,
    status: "Sold",
    image: imageUrl + "car-007.jpg",
  },
  {
    id: "008",
    vin: "2T1BURHE5JC048293",
    make: "Toyota",
    model: "Corolla",
    year: 2021,
    color: "Black",
    mileage: 287309,
    price: 22930,
    status: "For Sale",
    image: imageUrl + "car-008.jpg",
  },
];

// VIN: 1GCHK23D57F198562
// Make: Chevrolet
// Model: Silverado 2500
// Color: Dark Blue
// VIN: 3FAHP0HA6AR320198
// Make: Ford
// Model: Fusion
// Color: Burgundy
