import { useQuery } from "@tanstack/react-query";
import { getRentalsTodayActivity } from "../../services/apiBookings";

export function useTodayActivity() {
  const { isLoading, data: rentals } = useQuery({
    queryFn: getRentalsTodayActivity,
    queryKey: ["today-activity"],
  });

  return { rentals, isLoading };
}
