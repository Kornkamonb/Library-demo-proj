import React, { useState, useEffect } from "react"; // 👈 เพิ่ม useEffect
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  MenuItem,
} from "@mui/material";
import dayjs from "dayjs";

interface QAApprovalData {
  id: string;
  qa_apprv_by: string;
  hca_require: string;
  qa_apprv_remark: string;
}

interface QAApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAApprovalData & { update_date: string }) => void;
  defaultData?: Partial<QAApprovalData>;
}

const DialogQAApproval: React.FC<QAApprovalDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAApprovalData>({
    id: defaultData.id || "",
    qa_apprv_by: defaultData.qa_apprv_by || "",
    hca_require: defaultData.hca_require || "",
    qa_apprv_remark: defaultData.qa_apprv_remark || "",
  });

  // 🧠 useEffect: อัปเดต formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      qa_apprv_by: defaultData.qa_apprv_by || "",
      hca_require: defaultData.hca_require || "",
      qa_apprv_remark: defaultData.qa_apprv_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAApprovalData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    const dataToSubmit = {
      ...formData,
      update_date: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    };
    onSubmit(dataToSubmit);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          pb: 2,
          fontWeight: 600,
          fontSize: "1.25rem",
          color: "primary.main", // ใช้สี primary.main
          position: "relative",
          animation: "fadeIn 0.5s ease-in-out",
          "@keyframes fadeIn": {
            from: { opacity: 0, transform: "translateY(-5px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
          "&::after": {
            content: '""',
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: "3px",
            backgroundColor: "primary.main", // underline ใช้สี primary.main
            borderRadius: "3px",
          },
        }}
      >
        Job ID : A1_QA_Claim_{formData.id || "-"}
      </DialogTitle>
      <DialogContent dividers>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                mb: 0,
                color: "primary.main",
              }}
            >
              QA Approve By :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="QA Approve By"
              value={formData.qa_apprv_by}
              onChange={handleChange("qa_apprv_by")}
            />
          </div>
          <div></div>
          <div>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                mb: 0,
                color: "primary.main",
              }}
            >
              HCA Require :
            </Typography>
            <TextField
              select
              fullWidth
              margin="normal"
              label="HCA Require"
              value={formData.hca_require}
              onChange={handleChange("hca_require")}
            >
              <MenuItem value="Y">Y</MenuItem>
              <MenuItem value="N">N</MenuItem>
            </TextField>
          </div>
          <div className="flex items-center justify-center mt-10">
            <button
              // onClick={() => handleOpenDialog(row)}
              disabled={
                formData.hca_require === "N" || formData.hca_require === ""
              }
              // 👈 เพิ่มเงื่อนไขนี้
              className={`
      flex items-center justify-center gap-2
    w-28 h-10 text-sm font-semibold rounded-full shadow-md transition-all duration-300
    ${
      formData.hca_require === "N" || formData.hca_require === ""
        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
        : "bg-blue-200 hover:bg-blue-600 text-black hover:text-white hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
    }
  `}
            >
              HCA
            </button>
          </div>

          <div className="col-span-2">
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                mb: 0,
                color: "primary.main",
              }}
            >
              Remark :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              multiline
              minRows={2}
              label="QA Approve Remark"
              value={formData.qa_apprv_remark}
              onChange={handleChange("qa_apprv_remark")}
            />
          </div>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogQAApproval;
