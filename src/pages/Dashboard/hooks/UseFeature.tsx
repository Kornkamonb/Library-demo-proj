import { useState, useEffect } from "react";
import GetDataTable from "../funcs/GetTableData";
import { handleCreate } from "../funcs/HandleCreate";
import { handleUpdateEsc } from "../funcs/็HandleUpdateEsc";
import { handleUpdateQAConfirm } from "../funcs/HandleUpdateQAConfirm";
import { handleUpdateRc } from "../funcs/HandleUpdateRc";
import { handleUpdateVerify } from "../funcs/HandleUpdateVerify";
import { handleUpdateQAApprove } from "../funcs/HandleUpdateQAApprv";

export const HandleExport = () => {
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableDataLoading, setTableDataLoading] = useState<boolean>(false);
  const [openTableDialog, setOpenTableDialog] = useState(false);

  const handleOpenTableDialog = () => {
    setOpenTableDialog(true);
  };

  const handleCloseTableDialog = () => {
    setOpenTableDialog(false);
  };

  const fetchTableData = async () => {
    try {
      setTableDataLoading(true);
      const response = await GetDataTable();
      if (response && response.data) {
        setTableData(response.data);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      setTableDataLoading(false);
    }
  };

  useEffect(() => {
    fetchTableData();
  }, []);

  return {
    tableData,
    tableDataLoading,
    setTableDataLoading,
    handleOpenTableDialog,
    handleCloseTableDialog,
    openTableDialog,
  };
};
