import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Spinner from "../../ui/Spinner";
import { useSettings } from "./useSettings";
import { useUpdateSetting } from "./useUpdateSetting";

function UpdateSettingsForm() {
  const {
    isLoading,
    settings: {
      minBookingNumberOfDays,
      maxBookingNumberOfDays,
      rentPriceSedan,
      rentPriceVan,
      insurancePrice,
    } = {},
  } = useSettings();

  const { isUpdating, updateSetting } = useUpdateSetting();

  if (isLoading) return <Spinner />;

  function handleUpdate(e, field) {
    const { value } = e.target;

    if (!value) return;
    updateSetting({ [field]: value });
  }

  return (
    <Form>
      <FormRow label="Minimum number of days/booking">
        <Input
          type="number"
          id="minNumberOfDays"
          defaultValue={minBookingNumberOfDays}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "minBookingNumberOfDays")}
        />
      </FormRow>
      <FormRow label="Maximum number of days/booking">
        <Input
          type="number"
          id="maxNumberOfDays"
          defaultValue={maxBookingNumberOfDays}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "maxBookingNumberOfDays")}
        />
      </FormRow>
      <FormRow label="Sedan price/day">
        <Input
          type="number"
          id="sedanPrice"
          defaultValue={rentPriceSedan}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "rentPriceSedan")}
        />
      </FormRow>
      <FormRow label="Van price/day">
        <Input
          type="number"
          id="vanPrice"
          defaultValue={rentPriceVan}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "rentPriceVan")}
        />
      </FormRow>
      <FormRow label="Insurance Price">
        <Input
          type="number"
          id="insurance"
          defaultValue={insurancePrice}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "insurancePrice")}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
