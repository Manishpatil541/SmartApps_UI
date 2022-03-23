import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Skeleton } from "primereact/skeleton";

export default function DataTableSkeleton({ columnCount = 3, rowCount = 3 }) {
  const rows = Array.from({ length: rowCount }, (_, i) => i + 1);
  const cols = Array.from({ length: columnCount }, (_, i) => i + 1);

  const bodyTemplate = () => {
    return <Skeleton></Skeleton>;
  };

  return (
    <>
      <DataTable value={rows}>
        {cols.map((i) => (
          <Column
            key={i.toString()}
            field={i.toString()}
            body={bodyTemplate}
          ></Column>
        ))}
      </DataTable>
    </>
  );
}
