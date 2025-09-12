// useCascadingFiltersN.all.ts
import { useEffect, useMemo, useRef, useState } from "react";
import Get_filter_func from "../funcs/Get_filter";

type Row = Record<string, string | null | undefined>;

type Config<TKeys extends readonly string[]> = {
    /** ชื่อคอลัมน์เรียงจาก level 0 -> level N-1 */
    keys: TKeys;
    /** ค่าเริ่มต้นของ selections (ถ้าไม่ระบุจะเป็น ALL ทุกระดับ) */
    defaultSelections?: Partial<Record<TKeys[number], string>>;
    /** ค่าข้อความ ALL (ทั้ง label และ value), default: 'ALL' */
    allValue?: string;
    /** sort ค่าใน options (default: ไม่ sort) */
    sort?: boolean | ((a: string, b: string) => number);
    /** normalize ค่าที่ดึงจาก row ก่อนเอาไปเทียบ/แสดง (default: passthrough) */
    normalize?: (v: string) => string;
};

type Returned<TKeys extends readonly string[]> = {
    KEYS: TKeys;
    /** options ของแต่ละ level เป็น {label, value}[], มี ALL อยู่บนสุดเสมอ */
    optionsByLevel: Array<Array<{ label: string; value: string }>>;
    /** ค่าเลือกของแต่ละ level (string) — ค่าเริ่มต้นเป็น ALL */
    selections: string[];
    /** เซ็ตค่าที่ level i และเคลียร์ค่าถัดไปเป็น ALL อัตโนมัติ */
    setSelection: (levelIndex: number, value: string) => void;
    /** ล้างทุก selection = เซ็ตเป็น ALL ทั้งหมด */
    clearSelections: () => void;
    /** ล้างตั้งแต่ level i เป็นต้นไป = เซ็ตเป็น ALL */
    resetFrom: (levelIndex: number) => void;
    /** filter ปัจจุบัน (ตัด key ที่เป็น ALL ออก) */
    currentFilter: Partial<Record<TKeys[number], string>>;
    /** เลือกอย่างน้อย 1 ช่อง (กับโหมดนี้จะเป็น true เสมอ เพราะ ALL เป็นค่าเริ่มต้น) */
    canFetchTable: boolean;
    /** พร้อมยิง (กับโหมดนี้จะเป็น true เสมอ เพราะไม่มีค่าว่าง) */
    isReady: boolean;
    /** raw rows (debug) */
    rows: Row[];
    /** โหลดข้อมูลใหม่ */
    reload: () => Promise<void>;
    loading: boolean;
    error: unknown | null;
};

const uniq = (arr: (string | null | undefined)[]) =>
    Array.from(new Set(arr.filter(Boolean))) as string[];

const toLabelValue = (arr: string[]) => arr.map((v) => ({ label: v, value: v }));

export default function useCascadingFiltersNAll<TKeys extends readonly string[]>(
    config: Config<TKeys>
): Returned<TKeys> {
    const {
        keys: KEYS,
        defaultSelections,
        allValue = "ALL",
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

    const initialSelections = KEYS.map(
        (k) => defaultSelections?.[k] ?? allValue
    );

    const [selections, setSelections] = useState<string[]>(initialSelections);

    // avoid setState after unmount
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

    // mount
    useEffect(() => {
        reload();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // สร้าง options per level (แทรก ALL บนสุดเสมอ)
    const optionsByLevel = useMemo(() => {
        const opts: Array<Array<{ label: string; value: string }>> = [];

        for (let level = 0; level < KEYS.length; level++) {
            const key = KEYS[level];

            // filter ตาม selections ของระดับก่อนหน้า:
            // ถ้า selection = ALL -> ไม่กรองด้วย key นั้น (wildcard)
            let pool = rows;
            for (let i = 0; i < level; i++) {
                const prevKey = KEYS[i];
                const sel = selections[i];
                if (sel === allValue) continue;
                pool = pool.filter((r) => (r[prevKey] ?? "") === sel);
            }

            let values = uniq((level === 0 ? rows : pool).map((r) => r[key]))
                .map((v) => normalize(v))
                .filter((v) => typeof v === "string" && v.length > 0);

            if (sort) values = [...values].sort(typeof sort === "function" ? sort : undefined);

            const lvOptions = toLabelValue(values);

            // แทรก ALL บนสุด ถ้าไม่มีอยู่แล้ว
            if (!lvOptions.some((o) => o.value === allValue)) {
                lvOptions.unshift({ label: allValue, value: allValue });
            } else {
                // ensure ALL อยู่บนสุด
                const idx = lvOptions.findIndex((o) => o.value === allValue);
                if (idx > 0) {
                    const [it] = lvOptions.splice(idx, 1);
                    lvOptions.unshift(it);
                }
            }

            opts.push(lvOptions);
        }

        return opts;
    }, [rows, selections, KEYS, sort, normalize, allValue]);

    const setSelection = (levelIndex: number, value: string) => {
        setSelections((prev) => {
            const next = prev.slice();
            next[levelIndex] = value || allValue; // ถ้าใส่ค่าว่าง เผื่อไว้ -> ALL
            // เคลียร์ค่าถัดไปเป็น ALL ทั้งหมด
            for (let i = levelIndex + 1; i < next.length; i++) next[i] = allValue;
            return next;
        });
    };

    const resetFrom = (levelIndex: number) => {
        setSelections((prev) => {
            const next = prev.slice();
            for (let i = levelIndex; i < next.length; i++) next[i] = allValue;
            return next;
        });
    };

    const clearSelections = () => resetFrom(0);

    // currentFilter: ตัด key ที่เป็น ALL ออก (ไม่ส่งไปกรอง)
    const currentFilter = useMemo(() => {
        const obj: Partial<Record<TKeys[number], string>> = {};
        KEYS.forEach((k, i) => {
            const v = selections[i];
            if (v && v !== allValue) obj[k] = v;
        });
        return obj;
    }, [KEYS, selections, allValue]);

    // โหมด ALL: ทั้งสองอันจะ true เสมอ
    const canFetchTable = true;
    const isReady = true;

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
