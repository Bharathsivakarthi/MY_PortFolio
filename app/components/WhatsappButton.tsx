import React from "react";

interface WhatsAppButtonProps {

  phoneNumber: string;
  message?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber,
  message = "Hi, I'd like to know more",
}) => {
  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float"
    >
      <svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor" aria-hidden="true">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.738 5.47 2.031 7.77L0 32l8.45-2.213A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.28 13.28 0 01-6.77-1.85l-.485-.29-5.02 1.315 1.34-4.89-.317-.5A13.28 13.28 0 012.667 16C2.667 8.637 8.637 2.667 16 2.667S29.333 8.637 29.333 16 23.363 29.333 16 29.333zm7.29-9.94c-.4-.2-2.36-1.163-2.726-1.296-.366-.133-.633-.2-.9.2-.267.4-1.033 1.296-1.267 1.563-.233.267-.467.3-.867.1-.4-.2-1.687-.622-3.213-1.984-1.187-1.06-1.99-2.37-2.223-2.77-.233-.4-.025-.616.175-.816.18-.178.4-.467.6-.7.2-.233.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.167-1.233-2.967-.325-.78-.657-.674-.9-.686l-.767-.013c-.267 0-.7.1-1.067.5-.367.4-1.4 1.367-1.4 3.333s1.433 3.867 1.633 4.133c.2.267 2.82 4.307 6.833 6.04.955.413 1.7.66 2.282.845.958.305 1.83.262 2.52.16.77-.115 2.36-.965 2.693-1.897.333-.933.333-1.733.233-1.9-.1-.167-.367-.267-.767-.467z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;