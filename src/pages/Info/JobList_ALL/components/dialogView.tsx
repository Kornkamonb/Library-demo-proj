import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";

interface CarData {
  /* Identity */
  car_no: string;
  product_type: string;
  product_name: string;
  area: string;

  defect_item: string;
  claim_failure: string;

  fac_site: string;
  apn_no: string;
  inv_lot_claim: string;
  customer: string;

  /* Dates */
  claim_date: string | null;
  rtv_date: string | null;
  pln_finish_date: string | null;

  status: string;
  photo_att?: string | null;

  /* Sort / Rescreen */
  sort_yn: string;
  sort_mark: string;

  /* Occurance */
  proc_rc: string;
  proc_rc_desc: string;

  proc_rc_act_ca: string;
  proc_rc_act_pa: string;
  proc_rc_act_by: string;
  proc_rc_date: string | null;
  proc_rc_act_apprv: string;

  /* Escape */
  proc_esc: string;
  proc_esc_desc: string;

  proc_esc_act_ca: string;
  proc_esc_act_pa: string;
  proc_esc_act_by: string;
  proc_esc_date: string | null;
  proc_esc_act_apprv: string;

  /* QA */
  qa_issue_by: string;
  qa_issue_date: string | null;

  qa_confirm_by: string;
  qa_confirm_remark: string;
  qa_confirm_date: string | null;

  qa_apprv_by: string;
  qa_apprv_date: string | null;

  /* Verification */
  hca_require: string;
  verify_ref_doc: string | null;
  verify_ref_date: string | null;
  verify_remark: string | null;

  qa_8d_report_att: string | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  data: CarData | null;
  image?: string | null;
  handleGetFile: (fileName: string | null) => void;
}

const statusColor = (status: string) => {
  switch (status) {
    case "Finish":
      return "success";
    case "Delay":
      return "warning";
    default:
      return "info";
  }
};

export default function CarDetailDialog({
  open,
  onClose,
  data,
  image,
  handleGetFile,
}: Props) {
  if (!data) return null;

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [openPreview, setOpenPreview] = useState(false);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "36px",
            overflow: "hidden",
            backgroundColor: "#fff",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
            maxWidth: "2000px",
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
      {/* Header */}
      <DialogTitle className="flex justify-between items-center bg-slate-300 text-black">
        <div className="font-semibold">
          {data.car_no} - {data.product_name} {data.area} , {data.defect_item}
        </div>
        <div className="flex items-center gap-2">
          <Chip
            label={`STATUS: ${data.status}`}
            color={statusColor(data.status)}
          />
          <IconButton onClick={onClose}>
            <CloseIcon className="text-black" />
          </IconButton>
        </div>
      </DialogTitle>

      <DialogContent className="bg-slate-50">
        <div className="grid grid-cols-12 gap-4 mt-2">
          {/* Left column */}
          <div className="col-span-3 bg-white rounded-2xl-xl shadow p-4">
            <div className="w-full h-40 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
              <div className="flex items-center justify-center relative w-full h-35 bg-gray-100 rounded-2xl overflow-hidden group">
                {image ? (
                  <Box
                    component="img"
                    src={image}
                    alt="QA Claim"
                    onClick={() => {
                      setPreviewImage(image);
                      setOpenPreview(true);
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
                ) : (
                  <span className="text-sm text-gray-400">
                    No image available
                  </span>
                )}
                {openPreview && previewImage && (
                  <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                    onClick={() => setOpenPreview(false)}
                  >
                    <div
                      className="relative max-w-[90vw] max-h-[90vh]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => setOpenPreview(false)}
                        className="absolute -top-4 -right-4 bg-white rounded-2xl-full w-8 h-8 flex items-center justify-center shadow hover:bg-gray-200"
                      >
                        ✕
                      </button>

                      <img
                        src={previewImage}
                        alt="full preview"
                        className="max-w-full max-h-[90vh] rounded-2xl-lg shadow-lg object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <ul className="text-sm space-y-1">
              <li>
                <b>Product type:</b> {data.product_type}
              </li>
              <li>
                <b>Factory:</b> {data.fac_site}
              </li>
              <li>
                <b>Product:</b> {data.product_name}
              </li>
              <li>
                <b>APN:</b> {data.apn_no}
              </li>

              <li>
                <b>Customer:</b> {data.customer}
              </li>
            </ul>

            <h3 className="font-semibold text-blue-700 mt-2">Info</h3>
            <ul className="text-sm space-y-1">
              <li>
                <b>Claim failure:</b> {data.claim_failure}
              </li>
              <li>
                <b>Claim date:</b>{" "}
                {data.claim_date
                  ? dayjs(data.claim_date).format("DD/MM/YYYY")
                  : "-"}
              </li>
              <li>
                <b>RTV date:</b>{" "}
                {data.rtv_date
                  ? dayjs(data.rtv_date).format("DD/MM/YYYY")
                  : "-"}
              </li>
              <li>
                <b>Plan finish date:</b>{" "}
                {data.pln_finish_date
                  ? dayjs(data.pln_finish_date).format("DD/MM/YYYY")
                  : "-"}
              </li>
            </ul>

            <h3 className="font-semibold text-blue-700 mt-2">Sort/Rescreen</h3>
            <ul className="text-sm space-y-1">
              <li>
                <b>Sort:</b> {data.sort_yn}
              </li>
              <li>
                <b>Sort mark:</b> {data.sort_mark}
              </li>
            </ul>
            <h3 className="font-semibold text-blue-700 mt-2">8D report</h3>
            <ul className="text-sm font-bold space-y-1">
              <li>
                <b>File:</b>{" "}
                {data.qa_8d_report_att ? (
                  <span
                    onClick={() => handleGetFile(data.qa_8d_report_att)}
                    className="
                 text-blue-400 underline cursor-pointer
                 hover:text-blue-600
                 active:text-blue-800
                 transition-colors duration-150  ml-2
               "
                  >
                    {data.qa_8d_report_att}
                  </span>
                ) : (
                  <span className="text-gray-400 italic font-semibold">
                    No attached file
                  </span>
                )}
              </li>
            </ul>
          </div>

          {/* Center column */}
          <div className="col-span-6 space-y-2">
            <div className="bg-white rounded-2xl-xl shadow p-4">
              <h3 className="font-semibold text-blue-700 ">Occurance</h3>
              <div className="flex  items-center  gap-2">
                <p className="text-sm text-gray-600">Process root cause :</p>
                <div className="p-1 px-3 border rounded-2xl text-sm text-gray-500">
                  {data.proc_rc ? (
                    data.proc_rc
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </div>{" "}
              </div>

              <p className="text-sm text-gray-600 mt-2">Root cause </p>
              <div className="mt-2 p-2 border rounded-2xl text-sm text-gray-500">
                {data.proc_rc_desc ? (
                  data.proc_rc_desc
                ) : (
                  <span className="text-gray-400 italic">
                    Wait for updating
                  </span>
                )}
              </div>

              <h3 className="font-semibold text-green-600 mt-2 ">
                Occurance Action
              </h3>
              <p className="text-sm text-gray-600">Corrective Action</p>
              <div className="mt-2 p-2 border rounded-2xl text-sm text-gray-500">
                {data.proc_rc_act_ca ? (
                  data.proc_rc_act_ca
                ) : (
                  <span className="text-gray-400 italic ">
                    Wait for updating
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-2 ">Preventive Action</p>
              <div className="mt-2 p-2 border rounded-2xl text-sm text-gray-500">
                {data.proc_rc_act_pa ? (
                  data.proc_rc_act_pa
                ) : (
                  <span className="text-gray-400 italic">
                    Wait for updating
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600 mt-2 ">Action by :</p>
                  <div className="mt-2 p-1 px-3  text-sm text-gray-500">
                    {data.proc_rc_act_by ? (
                      data.proc_rc_act_by
                    ) : (
                      <span className="text-gray-400 italic">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600 mt-2 ">Approve by :</p>
                  <div className="mt-2 p-1 px-3  text-sm text-gray-500">
                    {data.proc_rc_act_apprv ? (
                      data.proc_rc_act_apprv
                    ) : (
                      <span className="text-gray-400 italic">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600 mt-2 ">Action date :</p>
                  <div className="mt-2 p-1 px-3 text-sm text-gray-500">
                    {data.proc_rc_date ? (
                      dayjs(data.proc_rc_date).format("DD/MM/YYYY")
                    ) : (
                      <span className="text-gray-400 italic">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl-xl shadow p-4">
              <h3 className="font-semibold text-blue-700 ">Escape</h3>
              <div className="flex  items-center  gap-2">
                <p className="text-sm text-gray-600">
                  Process escape root cause :
                </p>
                <div className=" p-1 border rounded-2xl px-3 text-sm text-gray-500">
                  {data.proc_esc ? (
                    data.proc_esc
                  ) : (
                    <span className="text-gray-400 italic ">
                      Wait for updating
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-gray-600 mt-2">Escape Root cause </p>
              <div className="mt-2 p-2 border rounded-2xl text-sm text-gray-500">
                {data.proc_esc_desc ? (
                  data.proc_esc_desc
                ) : (
                  <span className="text-gray-400 italic ">
                    Wait for updating
                  </span>
                )}
              </div>

              <h3 className="font-semibold text-green-600 mt-2 ">
                Escape Action
              </h3>
              <p className="text-sm text-gray-600">Corrective Action</p>
              <div className="mt-2 p-2 border rounded-2xl text-sm text-gray-500">
                {data.proc_esc_act_ca ? (
                  data.proc_esc_act_ca
                ) : (
                  <span className="text-gray-400 italic ">
                    Wait for updating
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-2 ">Preventive Action</p>
              <div className="mt-2 p-2  border rounded-2xl text-sm text-gray-500">
                {data.proc_esc_act_pa ? (
                  data.proc_esc_act_pa
                ) : (
                  <span className="text-gray-400 italic ">
                    Wait for updating
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600  ">Action by : </p>
                  <div className="  text-sm text-gray-500">
                    {data.proc_esc_act_by ? (
                      data.proc_esc_act_by
                    ) : (
                      <span className="text-gray-400 italic ">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600  ">Approve by :</p>
                  <div className=" text-sm text-gray-500">
                    {data.proc_esc_act_apprv ? (
                      data.proc_esc_act_apprv
                    ) : (
                      <span className="text-gray-400 italic ">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600 ">Action date :</p>
                  <div className="  text-sm text-gray-500">
                    {data.proc_esc_date ? (
                      dayjs(data.proc_esc_date).format("DD/MM/YYYY")
                    ) : (
                      <span className="text-gray-400 italic ">
                        Wait for updating
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-3 bg-white rounded-2xl-xl shadow p-4">
            <h3 className="font-semibold mb-2 text-blue-700">QA PIC</h3>
            <ul className="text-sm list-disc list-inside text-gray-600">
              <li>
                <b>QA issue by:</b>{" "}
                {data.qa_issue_by ? (
                  data.qa_issue_by
                ) : (
                  <span className="text-gray-400 italic ">
                    Wait for updating
                  </span>
                )}
              </li>
              <ul className="text-sm list-disc list-inside text-gray-600">
                <li>
                  <b>QA issue date:</b>{" "}
                  {data.qa_issue_date ? (
                    dayjs(data.qa_issue_date).format("DD/MM/YYYY")
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li className="mt-3">
                  <b>QA confirm by:</b>{" "}
                  {data.qa_confirm_by ? (
                    data.qa_confirm_by
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li>
                  <b>QA confirm remark:</b>{" "}
                  {data.qa_confirm_remark ? (
                    data.qa_confirm_remark
                  ) : (
                    <span className="text-gray-400 italic">-</span>
                  )}
                </li>
                <li>
                  <b>QA confirm date:</b>{" "}
                  {data.qa_confirm_date ? (
                    dayjs(data.qa_confirm_date).format("DD/MM/YYYY")
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li className="mt-3">
                  <b>QA Approve by:</b>{" "}
                  {data.qa_apprv_by ? (
                    data.qa_apprv_by
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li>
                  <b>QA approve date:</b>{" "}
                  {data.qa_apprv_date ? (
                    dayjs(data.qa_apprv_date).format("DD/MM/YYYY")
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
              </ul>

              <h3 className="font-semibold mb-2 mt-4 text-blue-700">
                Verification
              </h3>
              <ul className="text-sm list-disc list-inside text-gray-600">
                <li>
                  <b>HCA require:</b>{" "}
                  {data.hca_require ? (
                    data.hca_require
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li>
                  <b>Verify ref doc:</b>{" "}
                  {data.verify_ref_doc ? (
                    data.verify_ref_doc
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li className="mt-3">
                  <b>Verify ref date:</b>{" "}
                  {data.verify_ref_date ? (
                    dayjs(data.verify_ref_date).format("DD/MM/YYYY")
                  ) : (
                    <span className="text-gray-400 italic">
                      Wait for updating
                    </span>
                  )}
                </li>
                <li>
                  <b>Verify remark:</b>{" "}
                  {data.verify_remark ? (
                    data.verify_remark
                  ) : (
                    <span className="text-gray-400 italic">-</span>
                  )}
                </li>
              </ul>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
