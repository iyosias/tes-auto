import { useForm } from "react-hook-form";
import { useCreateCar } from "./useCreateCar";
import { useEditCar } from "./useEditCar";
import styled from "styled-components";

import Input from "../../ui/Input";
import FormRow from "../../ui/FormRow";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";

const StyledSelect = styled.select`
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid
    ${(props) =>
      props.type === "white"
        ? "var(--color-grey-100)"
        : "var(--color-grey-300)"};
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  font-weight: 500;
  box-shadow: var(--shadow-sm);
`;

function CreateCarForm({ carToEdit = {}, onCloseModal }) {
  const { isCreating, createCar } = useCreateCar();
  const { isEditing, editCar } = useEditCar();
  const isWorking = isCreating || isEditing;

  const { id: editId, ...editValues } = carToEdit;
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const { errors } = formState;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];

    if (isEditSession)
      editCar(
        { newCarData: { ...data, image }, id: editId },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    else
      createCar(
        { ...data, image: image },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
  }

  function onError(errors) {
    console.log(errors);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Vin" error={errors?.vin?.message}>
        <Input
          type="text"
          id="vin"
          disabled={isWorking}
          defaultValue=""
          {...register("vin", {
            required: "This field is required",
            validate: (value) =>
              value.length === 17 || "Vin has to be 17 characters",
          })}
        />
      </FormRow>

      <FormRow label="Year" error={errors?.year?.message}>
        <Input
          type="number"
          id="year"
          disabled={isWorking}
          {...register("year", {
            required: "This field is required",
            min: {
              value: 1980,
              message: "Car's year at a minimum must be 1980",
            },
          })}
        />
      </FormRow>

      <FormRow label="Make" error={errors?.make?.message}>
        <Input
          type="text"
          id="make"
          disabled={isWorking}
          {...register("make", { required: "This field is required" })}
        />
      </FormRow>
      <FormRow label="Model" error={errors?.model?.message}>
        <Input
          type="text"
          id="model"
          disabled={isWorking}
          {...register("model", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="Price" error={errors?.price?.message}>
        <Input
          type="number"
          id="price"
          disabled={isWorking}
          {...register("price", {
            required: "This field is required",
            validate: (value) =>
              value >= Number(getValues().year) ||
              "Price cannot be less that year",
          })}
        />
      </FormRow>

      <FormRow label="Mileage" error={errors?.mileage?.message}>
        <Input
          type="number"
          id="mileage"
          disabled={isWorking}
          {...register("mileage", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="Color" error={errors?.color?.message}>
        <Input
          type="text"
          id="color"
          disabled={isWorking}
          {...register("color", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="Status" error={errors?.status?.message}>
        <StyledSelect id="status" type="white" {...register("status")}>
          <option value="Sold">Sold</option>
          <option value="For Sale">For Sale</option>
        </StyledSelect>
        {/* <Input
          type="text"
          id="status"
          disabled={isWorking}
          {...register("status", { required: "This field is required" })}
        /> */}
      </FormRow>

      <FormRow label="Image">
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: isEditSession ? false : "This field is required",
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Edit Car" : "Create new car"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCarForm;
