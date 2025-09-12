import useFilterhooks from "../hooks/Combo.filter.hooks";
import DynamicAutocomplete from "../Components/DynamicAutocomplete";
import GetdataHook from "../hooks/getdata.hook";

const Homepage = () => {
  const {
    Select_lv1,
    Select_lv2,
    Select_lv3,
    Option_lv1,
    Option_lv2,
    Option_lv3,
    setlv1,
    setlv2,
    setlv3,
    isReady,
  } = useFilterhooks();
  const { data } = GetdataHook(Select_lv1, Select_lv2, Select_lv3);

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-3 gap-2">
        <DynamicAutocomplete
          options={Option_lv1}
          value={Select_lv1}
          onChange={setlv1}
          optionKey="lv1"
          label="LV1"
          placeholder="Select LV1"
        />
        <DynamicAutocomplete
          options={Option_lv2}
          value={Select_lv2}
          onChange={setlv2}
          optionKey="lv2"
          label="LV2"
          placeholder="Select LV2"
        />
        <DynamicAutocomplete
          options={Option_lv3}
          value={Select_lv3}
          onChange={setlv3}
          optionKey="lv3"
          label="LV3"
          placeholder="Select LV3"
        />
      </div>

      {isReady && (
        <>
          <pre>
            {JSON.stringify({ Select_lv1, Select_lv2, Select_lv3 }, null, 2)}
          </pre>
        </>
      )}
    </div>
  );
};

export default Homepage;
