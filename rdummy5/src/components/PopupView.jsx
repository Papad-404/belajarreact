import { X } from "lucide-react";

export default function PopupView({ title, subtitle }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 shadow-sm text-center">
      {/* Bagian Title */}
      <h3 className="text-base font- text-gray-800 dark:text-slate-100 mb-3">
        <X className="top-2 right-2 absolute w-4 h-4"/>
        {title}
      </h3>

      <h4 className="text-base font-light text-gray-800 dark:text-slate-100">
        {subtitle}
      </h4>
      </div>
  );
}