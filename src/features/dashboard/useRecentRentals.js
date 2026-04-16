import { subDays } from "date-fns";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getStaysAfterDate } from "../../services/apiBookings";

export function useRecentRentals() {
  const [searchParams] = useSearchParams();

  const numDays = !searchParams.get("last")
    ? 7
    : Number(searchParams.get("last"));

  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading, data: rentals } = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["rentals", `last-${numDays}`],
  });

  const confirmedRentals = rentals?.filter(
    (rental) =>
      rental.status === "checked-in" || rental.status === "checked-out",
  );

  return { isLoading, rentals, confirmedRentals, numDays };
}
