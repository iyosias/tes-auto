import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";
import CreateCarForm from "./CreateCarForm";
import { useDeleteCar } from "./useDeleteCar";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";
import { useCreateCar } from "./useCreateCar";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";

// Image, Year, Make, Model, Vin, Mileage, Price,

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Make = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Model = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

function CarRow({ car }) {
  const { isDeleting, deleteCar } = useDeleteCar();
  const { isCreating, createCar } = useCreateCar();

  const {
    id: carId,
    image,
    vin,
    make,
    model,
    price,
    mileage,
    year,
    color,
    status,
  } = car;

  function handleDuplicate() {
    createCar({
      make: `Copy of ${make}`,
      vin,
      model,
      year,
      price,
      mileage,
      image,
      color,
      status,
    });
  }

  return (
    <Table.Row>
      <Img src={image} />
      <div>{year}</div>
      <Make>{make}</Make>
      <Model>{model}</Model>
      <div>{vin}</div>
      <div>{mileage}</div>
      <Price>{formatCurrency(price)}</Price>
      <div>
        <button disabled={isCreating} onClick={handleDuplicate}>
          <HiSquare2Stack />
        </button>
        <Modal>
          <Modal.Open opens="edit">
            <button>
              <HiPencil />
            </button>
          </Modal.Open>
          <Modal.Window name="edit">
            <CreateCarForm carToEdit={car} />
          </Modal.Window>

          <Modal.Open opens="delete">
            <button>
              <HiTrash />
            </button>
          </Modal.Open>
          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="car"
              disabled={isDeleting}
              onConfirm={() => deleteCar(carId)}
            />
          </Modal.Window>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default CarRow;
