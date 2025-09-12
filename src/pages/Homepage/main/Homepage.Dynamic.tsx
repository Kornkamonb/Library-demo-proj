import useFilterhooks from "../hooks/Combo.filter.hooks";
import DynamicAutocomplete from "../Components/DynamicAutocomplete";
import GetdataHook from "../hooks/getdata.hook";
import useCascadingFiltersN from "../hooks/useCascadingFiltersN";

const Homepage = () => {
  const {
    KEYS, // เช่น ['lv1','lv2','lv3']
    optionsByLevel, // [{label,value}[], ...]
    selections, // ['val1','val2','val3']
    setSelection,
    currentFilter,
    canFetchTable,
    isReady,
    clearSelections,
  } = useCascadingFiltersN({
    keys: ["lv1", "lv2", "lv3"] as const,
    defaultSelections: { lv1: "", lv2: "", lv3: "" },
  });
  const { data } = GetdataHook(selections[0], selections[1], selections[2]);

  return (
    <div className="container mx-auto p-4">
      <div className="grid gap-3 md:grid-cols-3">
        <DynamicAutocomplete
          options={optionsByLevel[0]}
          value={selections[0]}
          onChange={(v) => setSelection(0, v)}
          label="Level 1"
          optionKey="value"
          placeholder="Select level 1"
        />
        <DynamicAutocomplete
          options={optionsByLevel[1]}
          value={selections[1]}
          onChange={(v) => setSelection(1, v)}
          label="Level 2"
          placeholder="Select level 2"
          disabled={!selections[0]}
          optionKey="value"
        />
        <DynamicAutocomplete
          options={optionsByLevel[2]}
          value={selections[2]}
          onChange={(v) => setSelection(2, v)}
          label="Level 3"
          placeholder="Select level 3"
          disabled={!selections[1]}
          optionKey="value"
        />

        <div className="col-span-full">
          <pre>
            {JSON.stringify({ currentFilter, canFetchTable, isReady }, null, 2)}
          </pre>
          <button disabled={!canFetchTable}>Preview</button>
          <button disabled={!isReady}>Fetch</button>
          <button onClick={clearSelections}>Clear</button>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
