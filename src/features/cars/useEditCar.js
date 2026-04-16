import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { editCar as editCarApi } from "../../services/apiCars";

export function useEditCar() {
  const queryClient = useQueryClient();
  const { isLoading: isEditing, mutate: editCar } = useMutation({
    mutationFn: ({ newCarData, id }) => editCarApi(newCarData, id),
    onSuccess: () => {
      toast.success("Car was successfully updated");
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isEditing, editCar };
}
