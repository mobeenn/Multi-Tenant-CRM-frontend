import { useUI } from "../context/UIContext";

export default function Modal({ title, children }) {
   const { modalOpen, closeModal } = useUI();
   if (!modalOpen) return null;

   return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
         <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
               <h2 className="text-lg font-bold">{title}</h2>
               <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-800"
               >
                  X
               </button>
            </div>
            {children}
         </div>
      </div>
   );
}
