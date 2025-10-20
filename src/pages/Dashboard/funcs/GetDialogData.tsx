import axios from "axios";
import Swal from "sweetalert2";

const GetDialogData = async () => {
  try {
    Swal.fire({
      title: "Loading...",
      text: "กำลังโหลดข้อมูล",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    const response = await axios.get(
      `${
        import.meta.env.VITE_API_NEST_IP
      }/smart-pth-cross-section/job-list/get-dialog-data`,
      {}
    );

    if (response.status === 200) {
      Swal.close();

      if (response.data.status === "OK") {
        // ✅ ใช้ข้อมูลจาก API ตรง ๆ เลย
        return response.data;
      } else {
        return response.data;
      }
    }
  } catch (error: any) {
    if (error.response) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: `Status: ${error.response.status} - ${error.response.statusText}`,
      });
      return null;
    }

    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
    });
    return null;
  }
};

export default GetDialogData;
