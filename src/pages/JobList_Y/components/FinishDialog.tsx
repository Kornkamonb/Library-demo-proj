// src/components/finishDialog.tsx
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

interface finishDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (row: any, value: string) => void;
  rowData: any;
}

const FinishDialog: React.FC<finishDialogProps> = ({
  open,
  onClose,
  onSubmit,
  rowData,
}) => {
  const [finishInput, setfinishInput] = useState("");

  // reset ค่า input ทุกครั้งที่เปิด dialog
  useEffect(() => {
    if (rowData) {
      setfinishInput(rowData.finish_job || "");
    }
  }, [rowData]);

  const handleSubmit = () => {
    if (rowData) {
      onSubmit(rowData, finishInput);
    }
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={(_, reason) => {
        if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
          onClose();
        }
      }}
    >
      <DialogTitle>Set Finish Job</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          autoFocus
          margin="dense"
          label="Finish Job"
          value={finishInput}
          onChange={(e) => setfinishInput(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={handleSubmit} color="primary" variant="contained">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FinishDialog;
