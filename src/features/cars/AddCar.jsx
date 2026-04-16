import Button from "../../ui/Button";
import CreateCarForm from "./CreateCarForm";
import Modal from "../../ui/Modal";
import CarTable from "./CarTable";

function AddCar() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button>Add new car</Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCarForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

// function AddCar() {
//   const [isOpenModal, setIsOpenModal] = useState(false);

//   return (
//     <div>
//       <Button onClick={() => setIsOpenModal((show) => !show)}>
//         Add new car
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateCarForm onCloseModal={() => setIsOpenModal(false)} />{" "}
//         </Modal>
//       )}
//     </div>
//   );
// }

export default AddCar;
