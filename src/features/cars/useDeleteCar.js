import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCar as deleteCarApi } from "../../services/apiCars";

export function useDeleteCar() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteCar } = useMutation({
    mutationFn: deleteCarApi,
    onSuccess: () => {
      toast.success("Car successfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["cars"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCar };
}
