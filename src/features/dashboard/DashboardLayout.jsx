import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "../../ui/Spinner";
import { useRecentRentals } from "./useRecentRentals";
import Stats from "./Stats";
import { useCars } from "../cars/useCars";
import SalesChart from "./SalesChart";
import DurationChart from "./DurationChart";
import Today from "../check-in-out/TodayActivity";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
  const { isLoading: isLoading1, bookings } = useRecentBookings();
  const {
    isLoading: isLoading2,
    confirmedRentals,
    numDays,
  } = useRecentRentals();

  const { cars, isLoading: isLoading3 } = useCars();

  if (isLoading1 || isLoading2 || isLoading3) return <Spinner />;

  console.log(bookings);
  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedRentals={confirmedRentals}
        numDays={numDays}
        carCount={cars.length}
      />
      <Today />
      <DurationChart confirmedRentals={confirmedRentals} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
