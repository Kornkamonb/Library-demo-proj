import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Button,
  MenuItem,
  Box,
  Divider,
  Paper,
} from "@mui/material";

interface QAUpdateData {
  id: string;
  fac_site: string;
  product_type: string;
  car_no: string;
  product_name: string;
  apn_no: string;
  inv_lot_claim: string;
  defect_item: string;
  area: string;
  claim_failure: string;
  claim_date: string;
  rtv_date: string;
  pln_finish_date: string;
  customer: string;
  photo_att: string;
  sort_yn: string;
  sort_mark: string;
  qa_issue_by: string;
}

interface QAUpdateDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAUpdateData) => void;
  defaultData?: Partial<QAUpdateData>;
}

const DialogEdit: React.FC<QAUpdateDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
}) => {
  const [formData, setFormData] = useState<QAUpdateData>({
    id: defaultData.id ?? "",
    fac_site: defaultData.fac_site ?? "",
    product_type: defaultData.product_type ?? "",
    car_no: defaultData.car_no ?? "",
    product_name: defaultData.product_name ?? "",
    apn_no: defaultData.apn_no ?? "",
    inv_lot_claim: defaultData.inv_lot_claim ?? "",
    defect_item: defaultData.defect_item ?? "",
    area: defaultData.area ?? "",
    claim_failure: defaultData.claim_failure ?? "",
    claim_date: defaultData.claim_date
      ? dayjs(defaultData.claim_date).format("YYYY-MM-DD")
      : "",
    rtv_date: defaultData.rtv_date
      ? dayjs(defaultData.rtv_date).format("YYYY-MM-DD")
      : "",
    pln_finish_date: defaultData.pln_finish_date
      ? dayjs(defaultData.pln_finish_date).format("YYYY-MM-DD")
      : "",
    customer: defaultData.customer ?? "",
    photo_att: defaultData.photo_att ?? "",
    sort_yn: defaultData.sort_yn ?? "",
    sort_mark: defaultData.sort_mark ?? "",
    qa_issue_by: defaultData.qa_issue_by ?? "",
  });

  useEffect(() => {
    if (open) {
      setFormData({
        id: defaultData.id ?? "",
        fac_site: defaultData.fac_site ?? "",
        product_type: defaultData.product_type ?? "",
        car_no: defaultData.car_no ?? "",
        product_name: defaultData.product_name ?? "",
        apn_no: defaultData.apn_no ?? "",
        inv_lot_claim: defaultData.inv_lot_claim ?? "",
        defect_item: defaultData.defect_item ?? "",
        area: defaultData.area ?? "",
        claim_failure: defaultData.claim_failure ?? "",
        claim_date: defaultData.claim_date
          ? dayjs(defaultData.claim_date).format("YYYY-MM-DD")
          : "",
        rtv_date: defaultData.rtv_date
          ? dayjs(defaultData.rtv_date).format("YYYY-MM-DD")
          : "",
        pln_finish_date: defaultData.pln_finish_date
          ? dayjs(defaultData.pln_finish_date).format("YYYY-MM-DD")
          : "",
        customer: defaultData.customer ?? "",
        photo_att: defaultData.photo_att ?? "",
        sort_yn: defaultData.sort_yn ?? "",
        sort_mark: defaultData.sort_mark ?? "",
        qa_issue_by: defaultData.qa_issue_by ?? "",
      });
    }
  }, [open, defaultData]);

  const handleChange =
    (field: keyof QAUpdateData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => onSubmit(formData);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  // const handleSubmit = () => onSubmit(formData, selectedFile);

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 1.5,
      backgroundColor: "#fafbff", // สีพื้นหลัง
      "& .MuiOutlinedInput-input": {
        color: "#1D4165", // สีข้อความ
      },
      "&:hover fieldset": {
        borderColor: "#1D4165",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#1D4165",
        borderWidth: 2,
      },
    },
    "& .MuiInputLabel-root": {
      color: "#69746A", // สี label ปกติ
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#1D4165", // สี label เวลาสนใจ (focused)
    },
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      slotProps={{
        paper: {
          sx: {
            borderRadius: "36px", // 👈 มุมโค้งใหญ่ชัดเจน
            overflow: "hidden", // 👈 บังคับให้เนื้อหาข้างในไม่ล้นมุม
            backgroundColor: "#fff",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
          },
        },
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(3px)",
          },
        },
      }}
    >
      {/* Title */}
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #21558A 0%, #C3D5E7 100%)",
          color: "white",
          py: 2.5,
          fontSize: "1.25rem",
          fontWeight: 600,
          letterSpacing: "0.5px",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          component="span"
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            px: 1.5,
            py: 0.5,
            borderRadius: 1.5,
            fontSize: "0.9rem",
            fontWeight: 700,
          }}
        >
          ✏️
        </Box>
        Edit QA Claim Record Job ID : A1_QA_Claim_{formData.id || "-"}
      </DialogTitle>

      {/* Content */}
      <DialogContent
        dividers
        sx={{
          px: 3,
          py: 3,
          backgroundColor: "#f8f9fa",
        }}
      >
        {/* Doc Info Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#21558A",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📄 Doc Info
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#21558A", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <div className="grid grid-cols-7 gap-2">
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="FAC SITE"
                  value={formData.fac_site}
                  onChange={handleChange("fac_site")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="PRODUCT TYPE"
                  value={formData.product_type}
                  onChange={handleChange("product_type")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-3">
                <TextField
                  fullWidth
                  size="small"
                  label="CAR NO"
                  value={formData.car_no}
                  onChange={handleChange("car_no")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
            </div>
          </Box>
        </Box>

        {/* Claim Info Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#21558A",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📊 Claim Info
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#21558A", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <div className="grid grid-cols-7 gap-2">
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="PRODUCT NAME"
                  value={formData.product_name}
                  onChange={handleChange("product_name")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="APN"
                  value={formData.apn_no}
                  onChange={handleChange("apn_no")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-3">
                <TextField
                  fullWidth
                  size="small"
                  label="INV LOT CLAIM"
                  value={formData.inv_lot_claim}
                  onChange={handleChange("inv_lot_claim")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="DEFECT ITEM"
                  value={formData.defect_item}
                  onChange={handleChange("defect_item")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="AREA"
                  value={formData.area}
                  onChange={handleChange("area")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-3">
                <TextField
                  fullWidth
                  size="small"
                  label="CLAIM FAILURE"
                  value={formData.claim_failure}
                  onChange={handleChange("claim_failure")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#21558A",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  Claim Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.claim_date}
                  onChange={handleChange("claim_date")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-2">
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#21558A",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  RTV Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.rtv_date}
                  onChange={handleChange("rtv_date")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-3">
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    color: "#21558A",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.7rem",
                  }}
                >
                  Plan Finish Date
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={formData.pln_finish_date}
                  onChange={handleChange("pln_finish_date")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
            </div>
          </Box>
        </Box>

        {/* Optional Section */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#21558A",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            🔧 Optional
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#21558A", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <div className="grid grid-cols-7 gap-2">
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="CUSTOMER"
                  value={formData.customer}
                  onChange={handleChange("customer")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-3">
                <TextField
                  fullWidth
                  size="small"
                  label="PHOTO ATT"
                  value={formData.photo_att}
                  onChange={handleChange("photo_att")}
                  margin="dense"
                  sx={textFieldStyles}
                />
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#487D4D]">
                    Upload Attachment
                  </label>

                  {/* Input Hidden */}
                  <input
                    id="fileUpload"
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setSelectedFile(file);
                    }}
                  />

                  {/* Stylish Select Button */}
                  <label
                    htmlFor="fileUpload"
                    className="cursor-pointer px-4 py-2 bg-[#487D4D] text-white rounded-lg hover:bg-[#3a6c40] w-fit transition-all"
                  >
                    Choose File
                  </label>

                  {/* File Preview */}
                  {selectedFile && (
                    <div className="flex items-center justify-between bg-gray-100 p-2 rounded-lg border border-[#c7d9c9]">
                      <div className="flex items-center gap-2">
                        {/* File Icon */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="#487D4D"
                          strokeWidth="2"
                          className="flex-shrink-0"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8l-4-4z" />
                          <polyline points="14 2 14 8 20 8" />
                        </svg>

                        <span className="text-sm text-gray-700 truncate max-w-[180px]">
                          {selectedFile.name}
                        </span>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={handleRemoveFile}
                        className="p-1 rounded-full hover:bg-red-200 transition"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="red"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="col-span-2">
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="SORT YN"
                  value={formData.sort_yn}
                  onChange={handleChange("sort_yn")}
                  margin="dense"
                  sx={textFieldStyles}
                >
                  <MenuItem value="Y">Y</MenuItem>
                  <MenuItem value="N">N</MenuItem>
                </TextField>
              </div>
            </div>
          </Box>
        </Box>

        {/* Containment Section */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#21558A",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            🛡️ Containment
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#21558A", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #e0e7ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
              },
            }}
          >
            <div className="grid grid-cols-7 gap-2">
              <div className="col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="SORT MARK"
                  value={formData.sort_mark}
                  onChange={handleChange("sort_mark")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
              <div className="col-span-5">
                <TextField
                  fullWidth
                  size="small"
                  label="QA ISSUE BY"
                  value={formData.qa_issue_by}
                  onChange={handleChange("qa_issue_by")}
                  margin="dense"
                  sx={textFieldStyles}
                />
              </div>
            </div>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          backgroundColor: "white",
          gap: 1.5,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: "#6b7280",
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 500,
            px: 3,
            py: 1,
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "#f3f4f6",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #508DC9 0%, #C3D5E7 100%)",
            textTransform: "none",
            fontSize: "1rem",
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #21558A 0%, #21558A 100%)",
              boxShadow: "0 6px 16px rgba(102, 126, 234, 0.4)",
            },
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogEdit;
