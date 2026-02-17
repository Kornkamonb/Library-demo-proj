import React, { useState, useEffect, forwardRef } from "react";
import Swal from "sweetalert2";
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
  Checkbox,
  Zoom,
} from "@mui/material";
import { FormControlLabel } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { TransitionProps } from "@mui/material/transitions";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Zoom ref={ref} {...props} />;
});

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
  hide_yn: string;
}

interface QAUpdateDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: QAUpdateData, file: File | null) => void;
  defaultData?: Partial<QAUpdateData>;
  handleDeleteImage: (id: string) => void;
  image?: string;
  setImageUrl?: (url: string) => void;
}

const DialogEdit: React.FC<QAUpdateDialogProps> = ({
  open,
  onClose,
  onSubmit,
  defaultData = {},
  handleDeleteImage,
  image,
  setImageUrl,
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
    hide_yn: defaultData.hide_yn ?? "N",
  });

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      hide_yn: event.target.checked ? "Y" : "N",
    }));
  };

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
        hide_yn: defaultData.hide_yn ?? "N",
      });
    }
  }, [open, defaultData]);

  const handleChange =
    (field: keyof QAUpdateData) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => onSubmit(formData, selectedFile);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  // const handleSubmit = () => onSubmit(formData, selectedFile);

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [openPreview, setOpenPreview] = useState(false);
  const [openPreviewNew, setOpenPreviewNew] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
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
      onClose={(_, reason) => {
        if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
          onClose();
        }
      }}
      fullWidth
      maxWidth="lg"
      slots={{ transition: Transition }}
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
          background: "linear-gradient(135deg, #80d8ff 0%,#03a9f4 100%)",
          color: "white",
          py: 1.5,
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
        <FormControlLabel
          label=""
          sx={{
            ".MuiFormControlLabel-label": {
              fontWeight: 600,
              color: "#03a9f4", // เขียวเข้ม
            },
          }}
          control={
            <Checkbox
              checked={formData.hide_yn === "Y"}
              onChange={handleCheckboxChange}
              icon={<RadioButtonUncheckedIcon />}
              checkedIcon={<CheckCircleIcon />}
              sx={{
                color: "#80d8ff", // สีตอนยังไม่ติ๊ก
                "&.Mui-checked": {
                  color: "#03a9f4", // สีตอนติ๊ก
                },
                "& .MuiSvgIcon-root": {
                  color: "inherit", // บังคับให้ icon ใช้สีเดียวกับ checkbox
                },
              }}
            />
          }
        />
      </DialogTitle>

      {/* Content */}
      <DialogContent
        dividers
        sx={{
          px: 2,
          py: 2,
          backgroundColor: "#f8f9fa",
        }}
      >
        {/* Doc Info Section */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="subtitle1"
            sx={{
              mb: 1.5,
              fontWeight: 700,
              color: "#03a9f4",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            📄 Doc Info
          </Typography>
          <Divider sx={{ mb: 2, borderColor: "#03a9f4", borderWidth: 1.5 }} />
          <Box
            component={Paper}
            elevation={0}
            sx={{
              p: 1,
              borderRadius: 2,
              border: "1px solid #80d8ff",
              backgroundColor: "white",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(3, 169, 244, 1)",
              },
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-6  gap-2">
              <div className="md: col-span-2">
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="FAC SITE"
                  value={formData.fac_site}
                  onChange={handleChange("fac_site")}
                  margin="dense"
                  sx={textFieldStyles}
                >
                  <MenuItem value="A1">A1</MenuItem>
                  <MenuItem value="N1">N1 </MenuItem>
                  <MenuItem value="K1">K1</MenuItem>
                  <MenuItem value="P1">P1</MenuItem>
                </TextField>
              </div>
              <div className="md: col-span-2">
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="PRODUCT TYPE"
                  value={formData.product_type}
                  onChange={handleChange("product_type")}
                  margin="dense"
                  sx={textFieldStyles}
                >
                  <MenuItem value="EFPC">EFPC</MenuItem>
                  <MenuItem value="SMT">SMT</MenuItem>
                </TextField>
              </div>
              <div className="md: col-span-2">
                <TextField
                  fullWidth
                  size="small"
                  label="CAR NO"
                  value={formData.car_no}
                  onChange={handleChange("car_no")}
                  margin="dense"
                  sx={textFieldStyles}
                ></TextField>
              </div>
            </div>
          </Box>
        </Box>

        {/* Claim Info Section */}

        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#03a9f4",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              📊 Claim Info
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box sx={{ mb: 2 }}>
              <Divider
                sx={{ mb: 2, borderColor: "#03a9f4", borderWidth: 1.5 }}
              />

              <div className="grid md:grid-cols-6  gap-2">
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-3 lg:col-span-2">
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 600,
                      color: "#03a9f4",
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
                <div className="md: col-span-3 lg:col-span-2">
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 600,
                      color: "#03a9f4",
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
                <div className="md: col-span-3 lg:col-span-2">
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 600,
                      color: "#03a9f4",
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
          </AccordionDetails>
        </Accordion>

        {/* Optional Section */}

        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#03a9f4",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              🔧 Optional
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#03a9f4", borderWidth: 1.5 }}
              />

              <div className="grid grid-cols-1 md:grid-cols-6  gap-2">
                <div className="md:col-span-2">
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
                <div className="col-span-1 md:col-span-4">
                  <div className="grid md:grid-cols-4 lg:grid-cols-2 gap-2 mt-2">
                    <div className="flex justify-end gap-2">
                      <input
                        id="fileUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0] ?? null;
                          setSelectedFile(file);

                          if (file && file.type.startsWith("image/")) {
                            const url = URL.createObjectURL(file);
                            setPreviewUrl(url);
                          } else {
                            setPreviewUrl(null);
                          }
                        }}
                      />
                      <label
                      //   htmlFor="fileUpload"
                      //   className="flex items-center justify-center gap-2
                      //  px-3 py-1
                      //  bg-gradient-to-r
                      //  from-sky-500 to-sky-500
                      //  hover:from-sky-300 hover:to-sky-300
                      //  text-white font-semibold
                      //  cursor-pointer
                      //  rounded-lg shadow-md
                      //  transition-all duration-300
                      //  hover:scale-105 hover:shadow-lg hover:text-black
                      //  focus:outline-none focus:ring-2 focus:ring-sky-900 "
                      ></label>
                      {formData.photo_att ? (
                        image &&
                        !selectedFile && (
                          <div className="flex items-center gap-2">
                            <Box
                              sx={{
                                mt: 1,
                                p: 1,
                                border: "1px dashed #80d8ff",
                                borderRadius: 2,
                                textAlign: "center",
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{ color: "#03a9f4" }}
                              >
                                Current Image (Click to preview)
                              </Typography>

                              <Box
                                component="img"
                                src={image}
                                alt="QA Claim"
                                onClick={() => {
                                  setPreviewImage(image);
                                  setOpenPreviewNew(true);
                                }}
                                sx={{
                                  mt: 1,
                                  maxHeight: 200,
                                  maxWidth: "100%",
                                  objectFit: "contain",
                                  borderRadius: 2,
                                  cursor: "pointer",
                                  transition: "0.2s",
                                  "&:hover": {
                                    opacity: 0.85,
                                    transform: "scale(1.05)",
                                  },
                                }}
                              />
                            </Box>

                            <button
                              onClick={async () => {
                                const confirm = await Swal.fire({
                                  icon: "warning",
                                  title: "ยืนยันการลบ",
                                  text: "คุณต้องการลบไฟล์นี้ใช่หรือไม่?",
                                  showCancelButton: true,
                                  confirmButtonText: "ตกลง",
                                  cancelButtonText: "ยกเลิก",
                                  confirmButtonColor: "#ef4444",
                                  cancelButtonColor: "#9ca3af",
                                });

                                if (!confirm.isConfirmed) return null;
                                handleDeleteImage(formData.id);
                                setImageUrl && setImageUrl("");
                                setFormData((prev) => ({
                                  ...prev,
                                  photo_att: "",
                                }));
                              }}
                              className="
                flex items-center justify-center gap-2
                px-3 py-1.5
                bg-red-400 hover:bg-red-600 
                text-black font-semibold
                cursor-pointer
                rounded-full shadow-md
                transition-all duration-300
                hover:scale-105 hover:shadow-lg hover:text-white
                focus:outline-none focus:ring-2 focus:ring-red-300
              "
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M6 7h12M9 7V4h6v3m-7 4v7m4-7v7m4-7v7M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        )
                      ) : (
                        <label
                          htmlFor="fileUpload"
                          className="flex items-center justify-center gap-2
                            px-3 py-1
                            bg-gradient-to-r
                            from-sky-600 to-sky-600
                            hover:from-sky-300 hover:to-sky-300
                            text-white font-semibold
                            cursor-pointer
                            rounded-lg shadow-md
                            transition-all duration-300
                            hover:scale-105 hover:shadow-lg hover:text-black
                            focus:outline-none focus:ring-2 focus:ring-sky-900 "
                        >
                          Choose Image
                        </label>
                      )}
                    </div>

                    <div>
                      {openPreviewNew && previewImage && (
                        <div
                          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                          onClick={() => setOpenPreviewNew(false)}
                        >
                          <div
                            className="relative max-w-[90vw] max-h-[90vh]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => setOpenPreviewNew(false)}
                              className="absolute -top-4 -right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-gray-200"
                            >
                              ✕
                            </button>

                            <img
                              src={previewImage}
                              alt="full preview"
                              className="max-w-full max-h-[90vh] rounded-lg shadow-lg object-contain"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* File Preview */}
                    <div className="md:col-span-3 lg:col-span-2">
                      {selectedFile && (
                        <div className="flex items-center justify-between bg-gray-100 p-2 rounded-lg border border-[#c7d9c9]">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            {previewUrl && (
                              <div className="flex items-center gap-3 bg-gray-100 p-2 rounded-lg border border-[#c7d9c9]">
                                {/* รูป Preview */}
                                <img
                                  src={previewUrl}
                                  onClick={() => setOpenPreview(true)}
                                  alt="preview"
                                  className="w-20 h-20"
                                />
                              </div>
                            )}

                            <span className="text-sm text-gray-700 truncate flex-1 min-w-0">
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
                  <div>
                    {openPreview && previewUrl && (
                      <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                        onClick={() => setOpenPreview(false)}
                      >
                        {/* กล่องรูป */}
                        <div
                          className="relative max-w-[90vw] max-h-[90vh]"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* ปุ่มปิด */}
                          <button
                            onClick={() => setOpenPreview(false)}
                            className="absolute -top-4 -right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-gray-200"
                          >
                            ✕
                          </button>

                          {/* รูปภาพ */}
                          <img
                            src={previewUrl}
                            alt="full preview"
                            className="max-w-full max-h-[90vh] rounded-lg shadow-lg object-contain"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* Containment Section */}
        <Accordion
          className="mb-3"
          sx={{
            borderRadius: 3, // ปรับความโค้ง (0–24)
            overflow: "hidden", // สำคัญมาก ไม่งั้นจะไม่โค้ง
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: "#03a9f4",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              🛡️ Containment
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Divider
                sx={{ mb: 2, borderColor: "#03a9f4", borderWidth: 1.5 }}
              />

              <div className="grid md:grid-cols-6  gap-2">
                <div className="md: col-span-1 lg:col-span-1">
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="SORT"
                    value={formData.sort_yn}
                    onChange={handleChange("sort_yn")}
                    margin="dense"
                    sx={textFieldStyles}
                  >
                    <MenuItem value="Y">Y</MenuItem>
                    <MenuItem value="N">N</MenuItem>
                  </TextField>
                </div>
                <div className="md: col-span-3 lg:col-span-2">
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
                <div className="md: col-span-2">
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
          </AccordionDetails>
        </Accordion>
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
            transition: "all 0.5s ease",
            "&:hover": {
              backgroundColor: "#f3f4f6",
              transform: "scale(1.05)",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            px: 3,
            py: 1,
            background: "linear-gradient(to right, #03a9f4, #03a9f4)", // lime-600
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.5s ease",
            "&:hover": {
              background: "linear-gradient(to right, #80d8ff,#80d8ff)", // lime-300
              transform: "scale(1.05)",
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              color: "#000",
            },
            "&:focus": {
              outline: "none",
              boxShadow: "0 0 0 2px #80d8ff", // lime-900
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
