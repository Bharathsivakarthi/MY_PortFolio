import React from "react";
import WhatsAppButton from "./WhatsappButton";

interface FloatingActionsProps {
  phoneNumber: string;
  message?: string;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({
  phoneNumber,
  message,
}) => {
  return (
    <div className="floating-stack">
      <WhatsAppButton phoneNumber={phoneNumber} message={message} />
    </div>
  );
};

export default FloatingActions;