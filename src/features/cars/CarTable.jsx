import Spinner from "../../ui/Spinner";
import CarRow from "./CarRow";
import { useCars } from "./useCars";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import { useSearchParams } from "react-router";

function CarTable() {
  const { isLoading, cars } = useCars();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;

  if (!cars.length) return <Empty resource="cars" />;

  // 1) Filter
  const filterValue = searchParams.get("price") || "all";

  let filteredCars;
  if (filterValue === "all") filteredCars = cars;
  if (filterValue === "under")
    filteredCars = cars.filter((car) => car.price <= 15000);
  if (filterValue === "over")
    filteredCars = cars.filter((car) => Number(car.price) > 15000);

  // 2) Sort
  const sortBy = searchParams.get("sortBy") || "make-asc";

  const [field, direction] = sortBy.split("-");
  console.log(field, direction);
  const modifier = direction === "asc" ? 1 : -1;

  let sortedCars;
  if (field !== "make")
    sortedCars = filteredCars.sort((a, b) => (a[field] - b[field]) * modifier);
  else
    sortedCars = filteredCars.sort(
      (a, b) => a[field].localeCompare(b[field]) * modifier,
    );

  return (
    <Menus>
      <Table columns="0.6fr 0.3fr 0.5fr 0.5fr 1fr 0.4fr 0.6fr 1fr">
        <Table.Header>
          <div></div>
          <div>Year</div>
          <div>Make</div>
          <div>Model</div>
          <div>VIN</div>
          <div>Mileage</div>
          <div>Price</div>
          <div></div>
        </Table.Header>
        <Table.Body
          data={sortedCars}
          render={(car) => <CarRow car={car} key={car.id} />}
        />
      </Table>
    </Menus>
  );
}

export default CarTable;
