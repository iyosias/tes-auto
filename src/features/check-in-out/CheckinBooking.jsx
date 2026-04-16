import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import Checkbox from "../../ui/Checkbox";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "../bookings/useBooking";
import Spinner from "../../ui/Spinner";
import { useEffect, useState } from "react";
import { formatCurrency } from "../../utils/helpers";
import { useCheckin } from "./useCheckin";
import { useSettings } from "../settings/useSettings";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const [confirmPaid, setConfirmPaid] = useState(false);
  const [addInsurance, setAddInsurance] = useState(false);
  const { booking, isLoading } = useBooking();
  const { settings, isLoading: isLoadingSettings } = useSettings();

  useEffect(() => {
    setConfirmPaid(booking?.isPaid ?? false);
    setAddInsurance(booking?.hasInsurance ?? false);
  }, [booking]);

  const moveBack = useMoveBack();
  const { checkin, isCheckingIn } = useCheckin();

  if (isLoading || isLoadingSettings) return <Spinner />;

  const {
    id: bookingId,
    members,
    totalPrice,
    extrasPrice,
    numOfDays,
    hasInsurance,
  } = booking;

  const optionalInsurancePrice = settings.insurancePrice * numOfDays;

  function handleCheckin() {
    if (!confirmPaid) return;

    if (addInsurance) {
      checkin({
        bookingId,
        insurance: {
          hasInsurance: true,
          extrasPrice: optionalInsurancePrice,
          totalPrice: totalPrice + optionalInsurancePrice,
        },
      });
    } else {
      checkin({ bookingId, insurance: {} });
    }
  }

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Check in booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      {!hasInsurance && (
        <Box>
          <Checkbox
            checked={addInsurance}
            onChange={() => {
              setAddInsurance((confirm) => !confirm);
              setConfirmPaid(false);
            }}
            disabled={addInsurance || isCheckingIn}
            id="insurance"
          >
            Include insurance for ${optionalInsurancePrice} for {numOfDays} days
          </Checkbox>
        </Box>
      )}

      <Box>
        <Checkbox
          checked={confirmPaid}
          onChange={() => setConfirmPaid((confirm) => !confirm)}
          disabled={confirmPaid || isCheckingIn}
          id="payment"
        >
          I confirm that {`${members.firstName} ${members.lastName}`} has paid
          paid the total amount of{" "}
          {!addInsurance
            ? formatCurrency(totalPrice + extrasPrice)
            : `${formatCurrency(totalPrice + extrasPrice)} + ${formatCurrency(optionalInsurancePrice)} = ${formatCurrency(totalPrice + extrasPrice + optionalInsurancePrice)}`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button onClick={handleCheckin} disabled={!confirmPaid || isCheckingIn}>
          Check in booking #{bookingId}
        </Button>
        <Button variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
