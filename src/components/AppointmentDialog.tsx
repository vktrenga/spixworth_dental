import React from "react";
import { createPortal } from "react-dom";

interface AppointmentDialogProps {
  open: boolean;
  onClose: () => void;
}

const AppointmentDialog: React.FC<AppointmentDialogProps> = ({ open, onClose }) => {
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Book an Appointment</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border rounded px-3 py-2" required />
          <input type="email" placeholder="Email" className="w-full border rounded px-3 py-2" required />
          <input type="tel" placeholder="Phone" className="w-full border rounded px-3 py-2" required />
          <input type="date" className="w-full border rounded px-3 py-2" required />
          <textarea placeholder="Reason for visit" className="w-full border rounded px-3 py-2" rows={3} />
          <div className="flex justify-end gap-2">
            <button type="button" className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
          </div>
        </form>
      </div>
    </div>,
    typeof window !== "undefined" ? document.body : ({} as HTMLElement)
  );
};

export default AppointmentDialog;
