import { useEffect, useState } from "react";

const GetdataHook = (lv1: string, lv2: string, lv3: string) => {
  const [data, setData] = useState([]);
  useEffect(() => {
    if (lv1 && lv2 && lv3) {
      console.log(lv1);
      console.log(lv2);
      console.log(lv3);
      setData([]);
    }
  }, [lv1, lv2, lv3]);

  return { data };
};

export default GetdataHook;
