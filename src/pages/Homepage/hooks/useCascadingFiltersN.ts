import { useEffect, useMemo, useRef, useState } from "react";
import Get_filter_func from "../funcs/Get_filter";

type Row = Record<string, string | null | undefined>;

type Config<TKeys extends readonly string[]> = {
    /** ชื่อคอลัมน์เรียงจาก level 0 -> level N-1 */
    keys: TKeys;
    /** ดึงข้อมูลทั้งหมดครั้งเดียว (master/combos) */
    /** ค่าเริ่มต้นของ selections (เช่นจาก URL) */
    defaultSelections?: Partial<Record<TKeys[number], string>>;
    /** sort ค่าใน options (default: ไม่ sort) */
    sort?: boolean | ((a: string, b: string) => number);
    /** normalize ค่าที่ดึงจาก row ก่อนเอาไปเทียบ/แสดง (default: passthrough) */
    normalize?: (v: string) => string;
};

type Returned<TKeys extends readonly string[]> = {
    KEYS: TKeys;
    /** options ของแต่ละ level เป็น {label, value}[] */
    optionsByLevel: Array<Array<{ label: string; value: string }>>;
    /** ค่าเลือกของแต่ละ level (string) */
    selections: string[];
    /** เซ็ตค่าที่ level i และเคลียร์ค่าถัดไปอัตโนมัติ */
    setSelection: (levelIndex: number, value: string) => void;
    /** ล้างทุก selection */
    clearSelections: () => void;
    /** ล้างตั้งแต่ level i เป็นต้นไป */
    resetFrom: (levelIndex: number) => void;
    /** filter ปัจจุบันในรูป object ตามชื่อคีย์ */
    currentFilter: Partial<Record<TKeys[number], string>>;
    /** เลือกอย่างน้อย 1 ช่อง */
    canFetchTable: boolean;
    /** เลือกครบทุกระดับ */
    isReady: boolean;
    /** raw rows (debug) */
    rows: Row[];
    /** โหลดข้อมูลใหม่ */
    reload: () => Promise<void>;
    /** state โหลด & error */
    loading: boolean;
    error: unknown | null;
};

const uniq = (arr: (string | null | undefined)[]) =>
    Array.from(new Set(arr.filter(Boolean))) as string[];

const toLabelValue = (arr: string[]) => arr.map((v) => ({ label: v, value: v }));

export default function useCascadingFiltersN<TKeys extends readonly string[]>(
    config: Config<TKeys>
): Returned<TKeys> {
    const {
        keys: KEYS,
        defaultSelections,
        sort = false,
        normalize = (v) => v,
    } = config;

    const fetcher = async () => {
        const res = await Get_filter_func(); // อาจมี Swal อยู่ในตัว
        // รองรับโครงสร้างที่ API คืนทั้งสองแบบ
        return (res?.data?.combos ?? res?.data ?? []) as Array<Record<string, any>>;
    };


    const [rows, setRows] = useState<Row[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown | null>(null);

    const [selections, setSelections] = useState<string[]>(
        () => KEYS.map((k) => defaultSelections?.[k] ?? "")
    );

    const mountedRef = useRef(true);
    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
        };
    }, []);

    const reload = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetcher();
            if (!mountedRef.current) return;
            setRows(Array.isArray(data) ? data : []);
        } catch (err) {
            if (!mountedRef.current) return;
            setError(err);
            setRows([]);
        } finally {
            if (mountedRef.current) setLoading(false);
        }
    };

    // โหลด combos ตอน mount
    useEffect(() => {
        // เรียกผ่านฟังก์ชันเดียวเพื่อให้ reuse กับ reload()
        reload();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // สร้าง options สำหรับแต่ละ level ตาม selections ก่อนหน้า
    const optionsByLevel = useMemo(() => {
        const opts: Array<Array<{ label: string; value: string }>> = [];

        for (let level = 0; level < KEYS.length; level++) {
            const key = KEYS[level];

            // filter ด้วย selections ของ level 0..level-1
            let pool = rows;
            for (let i = 0; i < level; i++) {
                const prevKey = KEYS[i];
                const val = selections[i];
                if (!val) {
                    pool = [];
                    break;
                }
                pool = pool.filter((r) => (r[prevKey] ?? "") === val);
            }

            // สร้างรายการค่าใน level นี้
            let values = uniq((level === 0 ? rows : pool).map((r) => r[key]));
            // normalize (เช่น trim) และกรองค่าที่ normalize แล้วว่าง
            values = values
                .map((v) => normalize(v))
                .filter((v) => typeof v === "string" && v.length > 0);

            // sort ถ้ากำหนด
            if (sort) {
                values = [...values].sort(typeof sort === "function" ? sort : undefined);
            }

            opts.push(toLabelValue(values));
        }

        return opts;
    }, [rows, selections, KEYS, sort, normalize]);

    const setSelection = (levelIndex: number, value: string) => {
        setSelections((prev) => {
            const next = prev.slice();
            next[levelIndex] = value || "";
            for (let i = levelIndex + 1; i < next.length; i++) next[i] = "";
            return next;
        });
    };

    const resetFrom = (levelIndex: number) => {
        setSelections((prev) => {
            const next = prev.slice();
            for (let i = levelIndex; i < next.length; i++) next[i] = "";
            return next;
        });
    };

    const clearSelections = () => resetFrom(0);

    const currentFilter = useMemo(() => {
        const obj: Partial<Record<TKeys[number], string>> = {};
        KEYS.forEach((k, i) => {
            if (selections[i]) obj[k] = selections[i];
        });
        return obj;
    }, [KEYS, selections]);

    const canFetchTable = selections.some(Boolean);
    const isReady = selections.every(Boolean);

    return {
        KEYS,
        optionsByLevel,
        selections,
        setSelection,
        clearSelections,
        resetFrom,
        currentFilter,
        canFetchTable,
        isReady,
        rows,
        reload,
        loading,
        error,
    };
}
