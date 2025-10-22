import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface QAVerifyData {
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
    verify_ref_doc: defaultData.verify_ref_doc || "",
    verify_remark: defaultData.verify_remark || "",
  });

  const handleChange =
    (field: keyof QAVerifyData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
    };

  const handleSubmit = () => {
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>QA Verification</DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          margin="normal"
          label="Verify Reference Document"
          value={formData.verify_ref_doc}
          onChange={handleChange("verify_ref_doc")}
        />
        <TextField
          fullWidth
          margin="normal"
          multiline
          minRows={2}
          label="Verify Remark"
          value={formData.verify_remark}
          onChange={handleChange("verify_remark")}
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

export default DialogQAVerify;
