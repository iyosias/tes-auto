import CarTable from "../features/cars/CarTable";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

import AddCar from "../features/cars/AddCar";
import CarTableOperations from "../features/cars/CarTableOperations";

function Cars() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Cars</Heading>
        <CarTableOperations />
      </Row>
      <Row>
        <CarTable />
        <AddCar />
      </Row>
    </>
  );
}

export default Cars;
