// useFilterhooks.autocomplete.ts
import { useEffect, useMemo, useState } from "react";
import Get_filter_func from "../funcs/Get_filter";

type Combo = {
  lv1: string;
  lv2: string;
  lv3: string;
};

// uniq helper
const uniq = (arr: (string | null | undefined)[]) =>
  Array.from(new Set(arr.filter(Boolean))) as string[];
// map เป็นอ็อบเจ็กต์ตาม key สำหรับ DynamicAutocomplete
const toOpts = (arr: string[], key: string) => arr.map((v) => ({ [key]: v }));

const useFilterhooks = () => {
  // ---------- source combos ----------
  const [mainFilter, setMainFilter] = useState<Combo[]>([]);

  // ---------- selections ----------
  const [Select_lv1, setSelect_lv1] = useState("");
  const [Select_lv2, setSelect_lv2] = useState("");
  const [Select_lv3, setSelect_lv3] = useState("");

  // ---------- derived options ----------
  const Option_lv1 = useMemo(
    () => toOpts(uniq(mainFilter.map((r) => r.lv1)), "lv1"),
    [mainFilter]
  );

  const Option_lv2 = useMemo(() => {
    if (!Select_lv1) return [];
    const lv1s = uniq(
      mainFilter.filter((r) => r.lv1 === Select_lv1).map((r) => r.lv2)
    );
    return toOpts(lv1s, "lv2");
  }, [mainFilter, Select_lv1]);

  const Option_lv3 = useMemo(() => {
    if (!Select_lv1 || !Select_lv2) return [];
    const lv2s = uniq(
      mainFilter
        .filter((r) => r.lv1 === Select_lv1 && r.lv2 === Select_lv2)
        .map((r) => r.lv3)
    );
    return toOpts(lv2s, "lv3");
  }, [mainFilter, Select_lv1, Select_lv2]);

  // ---------- fetch guards ----------
  const isReady = !!Select_lv1 && !!Select_lv2 && !!Select_lv3;

  const currentFilter = {
    lv1: Select_lv1 || undefined,
    lv2: Select_lv2 || undefined,
    lv3: Select_lv3 || undefined,
  };

  // ---------- load combos at mount ----------
  useEffect(() => {
    (async () => {
      // const res = await Get_filter_func(); // มี Swal ในตัว
      // const combos: Combo[] = res?.data?.combos ?? res?.data ?? [];
      // setMainFilter(combos);
      // // reset selections เมื่อ reload combos
      // setSelect_lv1("");
      // setSelect_lv2("");
      // setSelect_lv3("");
    })();
  }, []);

  // ---------- setters with cascade reset ----------
  const setlv1 = (v: string) => {
    setSelect_lv1(v || "");
    setSelect_lv2("");
    setSelect_lv3("");
  };
  const setlv2 = (v: string) => {
    setSelect_lv2(v || "");
    setSelect_lv3("");
  };
  const setlv3 = (v: string) => setSelect_lv3(v || "");

  const clearSelections = () => {
    setSelect_lv1("");
    setSelect_lv2("");
    setSelect_lv3("");
  };

  return {
    // options (objects for DynamicAutocomplete)
    Option_lv1,
    Option_lv2,
    Option_lv3,

    // selections
    Select_lv1,
    Select_lv2,
    Select_lv3,

    // setters
    setlv1,
    setlv2,
    setlv3,

    // meta
    mainFilter,
    currentFilter,
    isReady,

    clearSelections,
  };
};

export default useFilterhooks;
