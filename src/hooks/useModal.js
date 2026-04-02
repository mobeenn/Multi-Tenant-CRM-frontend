import { useUI } from "../context/UIContext";

export function useModal() {
   const { modalOpen, openModal, closeModal } = useUI();
   return { modalOpen, openModal, closeModal };
}
