import React from "react";
import { Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import TableMUIX from "./DynamicDataGrid";
import dayjs from "dayjs";
import { GridColDef } from "@mui/x-data-grid";

interface PosmItemData {
  id: string;
  product_name: string;
  lot_no: string;
  op_id: string;
  sent_time: string;
  plan_job: string;
  plan_time: string;
  finish_job: string;
  finish_time: string;
}

interface PosmItemDialogProps {
  open: boolean;
  onClose: () => void;
  itemCode: string | null;
  tableData: PosmItemData[];
  loading?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}

const TableDialog: React.FC<PosmItemDialogProps> = ({
  open,
  onClose,
  itemCode,
  tableData,
  loading = false,
  // maxWidth = "lg",
}) => {
  const columns: GridColDef[] = [
    {
      field: "sent_time",
      headerName: "Sent Time",
      minWidth: 180,
      renderCell: (params: any) => (
        <div className="text-sm md:text-base overflow-hidden text-ellipsis">
          {dayjs(params.value).format("YYYY-MM-DD HH:mm")}
        </div>
      ),
      headerAlign: "center",
      align: "center",
    },
    {
      field: "product_name",
      headerName: "Product Name",
      minWidth: 160,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "lot_no",
      headerName: "Lot No",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "op_id",
      headerName: "OP ID",
      minWidth: 110,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "plan_job",
      headerName: "Plan Job",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "plan_time",
      headerName: "Plan Time",
      minWidth: 180,
      renderCell: (params: any) => (
        <div className="text-sm md:text-base overflow-hidden text-ellipsis">
          {dayjs(params.value).format("YYYY-MM-DD HH:mm")}
        </div>
      ),
      headerAlign: "center",
      align: "center",
    },
    {
      field: "finish_job",
      headerName: "Finish Job",
      minWidth: 150,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "finish_time",
      headerName: "Finish Time",
      minWidth: 180,
      renderCell: (params: any) => (
        <div className="text-sm md:text-base overflow-hidden text-ellipsis">
          {dayjs(params.value).format("YYYY-MM-DD HH:mm")}
        </div>
      ),
      headerAlign: "center",
      align: "center",
    },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle> 1 Week Output {itemCode}</DialogTitle>
      <DialogContent>
        <TableMUIX
          datas={tableData}
          columns={columns}
          not_show_Count={false}
          loading={loading}
        />
        <Button onClick={onClose} sx={{ mt: 2 }}>
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default TableDialog;
