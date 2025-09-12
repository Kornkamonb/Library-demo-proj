import axios from "axios";
import Swal from "sweetalert2";
import Swal_Process_loading from "@/utility/Sweet_alert/Swal_Process_loading";
import SwalServerError from "@/utility/Sweet_alert/Swal_server_error";
import SwalNetworkError from "@/utility/Sweet_alert/Swal_newwork_error";

const Get_filter_func = async () => {
  try {
    // Swal loading
    await Swal_Process_loading();
    let params = {};
    const response = await axios.get(
      `${import.meta.env.VITE_API_IP}/glass-mask/gm-ratio/distinct-filter-test`,
      { params }
    );
    if (response.status === 200) {
      if (response.data.status === "OK") {
        Swal.close();
        return response.data;
      } else {
        Swal.close();
        return response.data;
      }
    }
  } catch (error: any) {
    if (error.response) {
      // ปัญหาเกิดจากการเชื่อมต่อไม่สำเร็จฝั่ง server
      await SwalServerError({ error });
      return null;
    }

    // ปัญหาเกิดจากการเชื่อมต่อไม่สำเร็จ ฝั่ง client or network
    await SwalNetworkError({ error });
    return null;
  }
};

export default Get_filter_func;
