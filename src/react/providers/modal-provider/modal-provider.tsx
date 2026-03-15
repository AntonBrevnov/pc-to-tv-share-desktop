import { FC, ReactNode } from "react";
import Modal from "react-modal";

interface ModalProviderProps {
    children: ReactNode;
}

Modal.setAppElement("#modal");

export const ModalProvider: FC<ModalProviderProps> = ({
    children
}) => {
    return <>{children}</>;
}