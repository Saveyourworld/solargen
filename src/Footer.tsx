import Modal from "./Modal";

// 1. Define the possible states for the modal
type ModalState = "privacy" | "terms" | null;

// 2. Define the props interface for TypeScript
interface FooterProps {
  openModal: ModalState;
  setOpenModal: (state: ModalState) => void;
}

export default function Footer({ openModal, setOpenModal }: FooterProps) {
  return (
    <footer className="py-8 bg-gray-950 text-gray-400 text-center text-sm border-t border-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        <p className="font-medium">© 2026 PortableFan NG. All rights reserved.</p>
        
        <div className="mt-4 flex justify-center gap-6">
          <button 
            onClick={() => setOpenModal("privacy")} 
            className="hover:text-white underline decoration-gray-700 underline-offset-4 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => setOpenModal("terms")} 
            className="hover:text-white underline decoration-gray-700 underline-offset-4 transition-colors cursor-pointer"
          >
            Terms of Service & Delivery
          </button>
        </div>

        {/* --- Privacy Policy Modal --- */}
        {openModal === "privacy" && (
          <Modal title="Privacy Policy" onClose={() => setOpenModal(null)}>
            <div className="space-y-4 text-left text-gray-700">
              <p>
                We value your privacy. All information collected (Name, Phone Number, and Delivery Address) is used 
                strictly for processing your order and facilitating delivery.
              </p>
              <p>
                We do not sell, rent, or share your personal data with third parties, except for our 
                trusted logistics partners to ensure your order reaches you.
              </p>
            </div>
          </Modal>
        )}

        {/* --- Terms of Service Modal --- */}
        {openModal === "terms" && (
          <Modal title="Terms & Delivery" onClose={() => setOpenModal(null)}>
            <div className="space-y-4 text-left text-gray-700">
              <section>
                <h4 className="font-bold text-gray-900">1. Operations</h4>
                <p>We operate from Lagos, Nigeria. Pay-On-Delivery is available for confirmed orders in major cities.</p>
              </section>
              <section>
                <h4 className="font-bold text-gray-900">2. Delivery Timelines</h4>
                <p>Lagos: 24–48 hours. Other States: 3–5 working days. You will receive a call from our agent before delivery.</p>
              </section>
              <section>
                <h4 className="font-bold text-gray-900">3. Returns</h4>
                <p>Returns are accepted within 7 days for factory defects only. Items must be in their original packaging.</p>
              </section>
            </div>
          </Modal>
        )}
      </div>
    </footer>
  );
}