import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface QAConfirmData {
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
    qa_confirm_by: defaultData.qa_confirm_by || "",
    qa_8d_report_att: defaultData.qa_8d_report_att || "",
    qa_confirm_remark: defaultData.qa_confirm_remark || "",
  });

  const handleChange =
    (field: keyof QAConfirmData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>QA Confirmation</DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          margin="normal"
          label="QA Confirm By"
          value={formData.qa_confirm_by}
          onChange={handleChange("qa_confirm_by")}
        />
        <TextField
          fullWidth
          margin="normal"
          label="8D Report Attach"
          value={formData.qa_8d_report_att}
          onChange={handleChange("qa_8d_report_att")}
        />
        <TextField
          fullWidth
          margin="normal"
          multiline
          minRows={2}
          label="QA Confirm Remark"
          value={formData.qa_confirm_remark}
          onChange={handleChange("qa_confirm_remark")}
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

export default DialogQAConfirm;
