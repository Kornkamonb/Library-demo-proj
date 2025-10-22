import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import dayjs from "dayjs";

interface QAApprovalData {
  qa_apprv_by: string;
  hca_require: string;
  qa_apprv_remark: string;
}

interface QAApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAApprovalData) => void;
  defaultData?: Partial<QAApprovalData>;
}

const DialogQAApproval: React.FC<QAApprovalDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAApprovalData>({
    qa_apprv_by: defaultData.qa_apprv_by || "",
    hca_require: defaultData.hca_require || "",
    qa_apprv_remark: defaultData.qa_apprv_remark || "",
  });

  const handleChange =
    (field: keyof QAApprovalData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    const dataToSubmit = {
      ...formData,
      update_date: dayjs().format("YYYY-MM-DD HH:mm:ss"), // ✅ อัปเดตใหม่ทุกครั้งก่อนส่ง
    };
    onSubmit(dataToSubmit);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>QA Approval</DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          margin="normal"
          label="QA Approve By"
          value={formData.qa_apprv_by}
          onChange={handleChange("qa_apprv_by")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="HCA Require"
          value={formData.hca_require}
          onChange={handleChange("hca_require")}
        />
        <TextField
          fullWidth
          margin="normal"
          multiline
          minRows={2}
          label="QA Approve Remark"
          value={formData.qa_apprv_remark}
          onChange={handleChange("qa_apprv_remark")}
        />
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
