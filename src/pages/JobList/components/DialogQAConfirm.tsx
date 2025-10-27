import React, { useState, useEffect } from "react"; // 👈 เพิ่ม useEffect ตรงนี้
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
} from "@mui/material";

interface QAConfirmData {
  id: string;
  qa_confirm_by: string;
  qa_8d_report_att: string;
  qa_confirm_remark: string;
}

interface QAConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAConfirmData) => void;
  defaultData?: Partial<QAConfirmData>;
}

const DialogQAConfirm: React.FC<QAConfirmDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAConfirmData>({
    id: defaultData.id || "",
    qa_confirm_by: defaultData.qa_confirm_by || "",
    qa_8d_report_att: defaultData.qa_8d_report_att || "",
    qa_confirm_remark: defaultData.qa_confirm_remark || "",
  });

  // 🧠 useEffect: อัปเดต formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      qa_confirm_by: defaultData.qa_confirm_by || "",
      qa_8d_report_att: defaultData.qa_8d_report_att || "",
      qa_confirm_remark: defaultData.qa_confirm_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAConfirmData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };
  const maxSize = "10MB";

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
              Confirm By :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="QA Confirm By"
              value={formData.qa_confirm_by}
              onChange={handleChange("qa_confirm_by")}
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
              8D report attach (size &lt; {maxSize}) :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="8D Report Attach"
              value={formData.qa_8d_report_att}
              onChange={handleChange("qa_8d_report_att")}
            />
          </div>
          <div></div>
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
              label="QA Confirm Remark"
              value={formData.qa_confirm_remark}
              onChange={handleChange("qa_confirm_remark")}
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

export default DialogQAConfirm;
