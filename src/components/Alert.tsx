import type { ReactNode } from "react";

interface Props{
    text: ReactNode;
    onClose: () => void;
}
const Alert = ({text, onClose}: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">{text}
    <button type="button" className="btn-close" onClick={onClose} data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    
  )
}

export default Alert 