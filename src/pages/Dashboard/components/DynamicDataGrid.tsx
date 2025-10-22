import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import CustomNoRowsOverlay from "./CustomNoRowsOverlay";

// ================== Type Definitions ==================
interface TableProps {
  datas: any[];
  columns: any[];
  not_show_Count?: boolean;
  loading?: boolean;
  heightProps?: number;
  widthProps?: string;
}

interface RowSelectionModel {
  type: "include" | "exclude";
  ids: Set<string>;
}

// ================== Main Component ==================
function TableMui({
  datas,
  columns,
  not_show_Count = false,
  loading = false,
  heightProps = 600,
  widthProps = "100%",
}: TableProps) {
  const [rowSelectionModel, setRowSelectionModel] = useState<RowSelectionModel>(
    {
      type: "include",
      ids: new Set(),
    }
  );
  const [_rowSelect, setRowSelect] = useState<any[]>([]);

  // Handle row selection
  const handleRowSelection = (value: RowSelectionModel) => {
    let selectedRows: any[] = [];

    if (value.type === "include") {
      selectedRows = datas.filter((item) => value.ids.has(item.id));
    } else {
      selectedRows = datas.filter((item) => !value.ids.has(item.id));
    }

    setRowSelect(selectedRows);
    setRowSelectionModel(value);
  };

  return (
    <div
      style={{ height: heightProps, width: widthProps }}
      className="grid grid-rows-1 gap-2 mt-2"
    >
      <DataGrid
        editMode="row"
        rows={datas}
        columns={columns}
        checkboxSelection={not_show_Count}
        rowSelectionModel={rowSelectionModel}
        onRowSelectionModelChange={(newSelection) =>
          handleRowSelection(newSelection as RowSelectionModel)
        }
        disableRowSelectionOnClick
        getRowHeight={() => "auto"}
        loading={loading}
        slots={{
          noRowsOverlay: CustomNoRowsOverlay,
        }}
        slotProps={{
          toolbar: {
            printOptions: { disableToolbarButton: true },
            csvOptions: { disableToolbarButton: true },
          },
        }}
        showToolbar
        initialState={{
          pagination: { paginationModel: { pageSize: 50 } },
        }}
        sx={{
          "& .MuiDataGrid-columnHeaders": {
            color: "var(--color-primary)",
            fontWeight: "bold",
            fontSize: "15px",
          },
          "& .MuiTablePagination-root": {
            color: "var(--color-base-content)",
          },
          "& .MuiButtonBase-root": { color: "var(--color-primary)" },
          "& .MuiDataGrid-cell": {
            padding: "2px 4px",
            fontSize: "14px",
            alignContent: "center",
            borderRight: "1px solid var(--color-base-300, #e5e7eb)",
          },
          "& .MuiDataGrid-columnSeparator": {
            display: "flex",
            color: "var(--color-base-300, #e5e7eb)",
          },
          "& .MuiDataGrid-columnHeader": {
            borderRight: "1px solid var(--color-base-300, #e5e7eb)",
          },
        }}
      />
    </div>
  );
}

export default TableMui;
