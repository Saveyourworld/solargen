import React from "react";

// 1. Define the TypeScript rules for the props
interface ModalProps {
  title: string;
  children?: React.ReactNode;
  onClose: () => void;
}

// 2. Apply the rules to the component and return the UI
export default function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
      <div className="bg-white text-gray-800 rounded-lg max-w-md w-full p-6 max-h-[80vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <div className="text-sm mb-4 space-y-2">{children}</div>
        <button 
          onClick={onClose} 
          className="w-full bg-orange-600 text-white font-bold py-2 rounded mt-4 hover:bg-orange-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}