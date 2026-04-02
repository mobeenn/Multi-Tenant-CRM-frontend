import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
   const [loading, setLoading] = useState(false);
   const [modalOpen, setModalOpen] = useState(false);

   const openModal = () => setModalOpen(true);
   const closeModal = () => setModalOpen(false);

   return (
      <UIContext.Provider
         value={{ loading, setLoading, modalOpen, openModal, closeModal }}
      >
         {children}
      </UIContext.Provider>
   );
};

export const useUI = () => useContext(UIContext);
