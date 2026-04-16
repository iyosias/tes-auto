import { useState } from "react";
import { isFuture, isPast, isToday } from "date-fns";
import supabase from "../services/supabase";
import Button from "../ui/Button";
import { subtractDates } from "../utils/helpers";

import { bookings } from "./data-bookings";
import { cars } from "./data-cars";
import { members } from "./data-members";

// const originalSettings = {
//   minBookingLength: 3,
//   maxBookingLength: 30,
//   maxMembersPerBooking: 10,
//   breakfastPrice: 15,
// };

async function deleteMembers() {
  const { error } = await supabase.from("members").delete().gt("id", 0);
  if (error) console.log(error.message);
}

async function deleteCars() {
  const { error } = await supabase.from("cars").delete().gt("id", 0);
  if (error) console.log(error.message);
}

async function deleteBookings() {
  const { error } = await supabase.from("bookings").delete().gt("id", 0);
  if (error) console.log(error.message);
}

async function createMembers() {
  const { error } = await supabase.from("members").insert(members);
  if (error) console.log(error.message);
}

async function createCars() {
  const { error } = await supabase.from("cars").insert(cars);
  if (error) console.log(error.message);
}

async function createBookings() {
  // Bookings need a memberId and a carId. We can't tell Supabase IDs for each object, it will calculate them on its own. So it might be different for different people, especially after multiple uploads. Therefore, we need to first get all memberIds and carIds, and then replace the original IDs in the booking data with the actual ones from the DB
  const { data: membersIds } = await supabase
    .from("members")
    .select("id")
    .order("id");
  const allMemberIds = membersIds.map((car) => car.id);
  const { data: carsIds } = await supabase
    .from("cars")
    .select("id")
    .order("id");
  const allCarIds = carsIds.map((car) => car.id);

  const finalBookings = bookings.map((booking) => {
    // Here relying on the order of cars, as they don't have and ID yet
    // const car = cars.at(booking.carId - 1);
    const numOfDays = subtractDates(booking.endDate, booking.startDate);
    // const carPrice = numOfDays * (car.regularPrice - car.discount);
    const carPrice = numOfDays * 25;
    const extrasPrice = booking.hasInsurance ? numOfDays * 15 : 0; // hardcoded insurance price
    const totalPrice = carPrice + extrasPrice;

    let status;
    if (
      isPast(new Date(booking.endDate)) &&
      !isToday(new Date(booking.endDate))
    )
      status = "checked-out";
    if (
      isFuture(new Date(booking.startDate)) ||
      isToday(new Date(booking.startDate))
    )
      status = "unconfirmed";
    if (
      (isFuture(new Date(booking.endDate)) ||
        isToday(new Date(booking.endDate))) &&
      isPast(new Date(booking.startDate)) &&
      !isToday(new Date(booking.startDate))
    )
      status = "checked-in";

    return {
      ...booking,
      numOfDays,
      carPrice,
      extrasPrice,
      totalPrice,
      memberId: allMemberIds.at(booking.memberId - 1),
      carId: allCarIds.at(booking.carId - 1),
      status,
    };
  });

  console.log(finalBookings);

  const { error } = await supabase.from("bookings").insert(finalBookings);
  if (error) console.log(error.message);
}

function Uploader() {
  const [isLoading, setIsLoading] = useState(false);

  async function uploadAll() {
    setIsLoading(true);
    // Bookings need to be deleted FIRST
    await deleteBookings();
    await deleteMembers();
    await deleteCars();

    // Bookings need to be created LAST
    await createMembers();
    await createCars();
    await createBookings();

    setIsLoading(false);
  }

  async function uploadBookings() {
    setIsLoading(true);
    await deleteBookings();
    await createBookings();
    setIsLoading(false);
  }

  return (
    <div
      style={{
        marginTop: "auto",
        backgroundColor: "#e0e7ff",
        padding: "8px",
        borderRadius: "5px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <h3>SAMPLE DATA</h3>

      <Button onClick={uploadAll} disabled={isLoading}>
        Upload ALL
      </Button>

      <Button onClick={uploadBookings} disabled={isLoading}>
        Upload bookings ONLY
      </Button>
    </div>
  );
}

export default Uploader;
