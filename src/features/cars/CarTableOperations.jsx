import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function CarTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="price"
        options={[
          { value: "all", label: "All" },
          { value: "under", label: "Under 15k" },
          { value: "over", label: "Over 15k" },
        ]}
      />
      <SortBy
        options={[
          { value: "make-asc", label: "Sort Make by Ascending" },
          { value: "make-desc", label: "Sort Make by Decending" },
          { value: "price-asc", label: "Sort by price (low - high)" },
          { value: "price-desc", label: "Sort by price (high - low)" },
          { value: "year-asc", label: "Sort by year (low - high)" },
          { value: "year-desc", label: "Sort by year (high - low)" },
        ]}
      />
    </TableOperations>
  );
}

export default CarTableOperations;
