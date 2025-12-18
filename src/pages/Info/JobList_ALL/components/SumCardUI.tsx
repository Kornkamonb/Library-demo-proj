import React from "react";

interface SummaryData {
  planed: string;
  wip: string;
}

interface Props {
  data: SummaryData;
}

const SummaryCountCard: React.FC<Props> = ({ data }) => {
  return (
    <div className="grid grid-cols-2 gap-2 p-2">
      {/* Planed Card */}
      <div className="  rounded-xl p-4 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200">
        <div className="flex items-center justify-between ">
          <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
            Planed
          </h3>
          <p className="text-3xl font-bold text-gray-900">{data.planed}</p>
          <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* WIP Card */}
      <div className=" rounded-xl p-4 border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all duration-200">
        <div className="flex items-center justify-between ">
          <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-wider">
            WIP
          </h3>
          <p className="text-3xl font-bold text-gray-900">{data.wip}</p>
          <div className="w-9 h-9 bg-orange-50 rounded-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SummaryCountCard;
