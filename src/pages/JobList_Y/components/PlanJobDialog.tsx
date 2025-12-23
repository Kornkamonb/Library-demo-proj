// src/components/PlanJobDialog.tsx
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

interface PlanJobDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (row: any, value: string) => void;
  rowData: any;
}

const PlanJobDialog: React.FC<PlanJobDialogProps> = ({
  open,
  onClose,
  onSubmit,
  rowData,
}) => {
  const [planJobInput, setPlanJobInput] = useState("");

  // reset ค่า input ทุกครั้งที่เปิด dialog
  useEffect(() => {
    if (rowData) {
      setPlanJobInput(rowData.plan_job || "");
    }
  }, [rowData]);

  const handleSubmit = () => {
    if (rowData) {
      onSubmit(rowData, planJobInput);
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
      <DialogTitle>Set Block Qty</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          autoFocus
          margin="dense"
          label="Plan Job"
          value={planJobInput}
          onChange={(e) => setPlanJobInput(e.target.value)}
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

export default PlanJobDialog;
