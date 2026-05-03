import { useState } from "react";
import Modal from "./Modal";

export default function Footer() {
  const [openModal, setOpenModal] = useState(null);

  return (
    <footer className="py-6 bg-gray-900 text-gray-400 text-center text-sm">
      <p>© 2026 PortableFan NG. All rights reserved.</p>
      <div className="mt-4 space-x-4">
        <button onClick={() => setOpenModal("privacy")} className="hover:text-white underline">
          Privacy Policy
        </button>
        <button onClick={() => setOpenModal("terms")} className="hover:text-white underline">
          Terms of Service & Delivery
        </button>
      </div>

      {openModal === "privacy" && (
        <Modal title="Privacy Policy" onClose={() => setOpenModal(null)}>
          <p>We respect your privacy. All information collected (Name, Phone Number, Delivery Address) is strictly used for processing your order.</p>
          <p>We do not sell, rent, or share your data outside of our logistics partners.</p>
        </Modal>
      )}

      {openModal === "terms" && (
        <Modal title="Terms of Service & Delivery" onClose={() => setOpenModal(null)}>
          <p><strong>1. Operations:</strong> Based in Lagos, Nigeria. Pay-On-Delivery available in major cities.</p>
          <p><strong>2. Delivery Timelines:</strong> Lagos: 24–48 hrs. Nationwide: 2–5 working days.</p>
          <p><strong>3. Returns & Refunds:</strong> Returns accepted for defects within 7 days with original packaging.</p>
        </Modal>
      )}
    </footer>
  );
}
