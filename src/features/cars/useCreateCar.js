import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCar as createCarApi } from "../../services/apiCars";

export function useCreateCar() {
  const queryClient = useQueryClient();
  const { isLoading: isCreating, mutate: createCar } = useMutation({
    mutationFn: createCarApi,
    onSuccess: () => {
      toast.success("New car successfully created");
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isCreating, createCar };
}
