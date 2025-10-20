import { useState, useEffect, useMemo } from "react";
import GetDataTable from "../funcs/GetTableData";
import GetDialogData from "../funcs/GetDialogData";
import GetSumCardData from "../funcs/GetSumCardData";
import dayjs from "dayjs";

export const HandleExport = () => {
  const [selectDateFrom, setSelectDateFrom] = useState<string>(
    dayjs().subtract(7, "day").format("YYYY-MM-DD")
  );

  const [selectDateTo, setSelectDateTo] = useState<string>(
    dayjs().format("YYYY-MM-DD")
  );

  const [selectedLot, setSelectedLot] = useState("ALL");
  const [tableDataLoading, setTableDataLoading] = useState<boolean>(false);
  const [allData, setAllData] = useState<any[]>([]);
  const [dialogData, setDialogData] = useState<any[]>([]);
  const [sumCardData, setSumCardData] = useState<any[]>([]);
  const [openTableDialog, setOpenTableDialog] = useState(false);

  const handleOpenTableDialog = () => {
    setOpenTableDialog(true);
  };

  const handleCloseTableDialog = () => {
    setOpenTableDialog(false);
  };

  const fetchData = async () => {
    try {
      // setTableDataLoading(true);
      const response = await GetDataTable({
        lot_no: "ALL",
      });

      if (response && response.data) {
        setAllData(response.data);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      // setTableDataLoading(false);
    }
  };

  const fetchDialogData = async () => {
    try {
      // setTableDataLoading(true);
      const response = await GetDialogData();

      if (response && response.data) {
        setDialogData(response.data.rows);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      // setTableDataLoading(false);
    }
  };

  const fetchSumCardData = async () => {
    try {
      // setTableDataLoading(true);
      const response = await GetSumCardData();

      if (response && response.data) {
        console.log(response.data);
        setSumCardData(response.data[0]);
      }
    } catch (err) {
      console.error("Fetch failed:", err);
    } finally {
      // setTableDataLoading(false);
    }
  };

  const tableData = useMemo(() => {
    if (selectedLot === "ALL") return allData;
    return allData.filter((row) => row.lot_no === selectedLot);
  }, [allData, selectedLot]);

  const lotOptions = useMemo(() => {
    const lots = allData.map((row) => row.lot_no);
    return ["ALL", ...Array.from(new Set(lots))];
  }, [allData]);

  useEffect(() => {
    fetchData();
    fetchDialogData();
    fetchSumCardData();
  }, [selectDateFrom, selectDateTo]);

  return {
    tableData,
    selectDateFrom,
    setSelectDateFrom,
    selectDateTo,
    setSelectDateTo,
    selectedLot,
    setSelectedLot,
    tableDataLoading,
    setTableDataLoading,
    lotOptions,
    dialogData,
    sumCardData,
    handleOpenTableDialog,
    handleCloseTableDialog,
    openTableDialog,
  };
};
