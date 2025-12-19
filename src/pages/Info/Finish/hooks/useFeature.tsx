import { useState, useEffect } from "react";
import GetDataTable from "../funcs/GetTableData";

const UseFeature = () => {
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableDataLoading, setTableDataLoading] = useState<boolean>(false);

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
  };
};

export default UseFeature;
