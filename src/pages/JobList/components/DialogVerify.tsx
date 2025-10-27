import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
} from "@mui/material";

interface QAVerifyData {
  id: string;
  verify_ref_doc: string;
  verify_remark: string;
}

interface QAVerifyDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAVerifyData) => void;
  defaultData?: Partial<QAVerifyData>;
}

const DialogQAVerify: React.FC<QAVerifyDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAVerifyData>({
    id: defaultData.id || "",
    verify_ref_doc: defaultData.verify_ref_doc || "",
    verify_remark: defaultData.verify_remark || "",
  });

  // ✅ อัปเดตค่า formData ทุกครั้งที่ defaultData เปลี่ยน
  useEffect(() => {
    setFormData({
      id: defaultData.id || "",
      verify_ref_doc: defaultData.verify_ref_doc || "",
      verify_remark: defaultData.verify_remark || "",
    });
  }, [defaultData]);

  const handleChange =
    (field: keyof QAVerifyData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          pb: 2,
          fontWeight: 600,
          fontSize: "1.25rem",
          color: "primary.main",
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
            backgroundColor: "primary.main",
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
              Verify Reference Document :
            </Typography>
            <TextField
              fullWidth
              margin="normal"
              label="Verify Reference Document"
              value={formData.verify_ref_doc}
              onChange={handleChange("verify_ref_doc")}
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
              label="Verify Remark"
              value={formData.verify_remark}
              onChange={handleChange("verify_remark")}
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

export default DialogQAVerify;
