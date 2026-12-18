"use client" 
import React, { useState } from "react";

interface ResumeDownloadButtonProps {
  /** Path or full URL to the PDF */
  fileUrl: string;
  /** Filename shown when saved */
  fileName?: string;
  label?: string;
  /** Use the hero-sized variant to sit beside .secondary-button */
  heroVariant?: boolean;
  className?: string;
}

type Status = "idle" | "downloading" | "done" | "error";

const ResumeDownloadButton: React.FC<ResumeDownloadButtonProps> = ({
  fileUrl,
  fileName = "Bharath_Resume.pdf",
  label = "Download Resume",
  heroVariant = false,
  className = "",
}) => {
  const [status, setStatus] = useState<Status>("idle");

  const handleDownload = async () => {
    setStatus("downloading");
    try {
      const res = await fetch(fileUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(link.href);

      setStatus("done");
    } catch (err) {
      console.error("Resume download failed:", err);
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  const text =
    status === "downloading"
      ? "Downloading…"
      : status === "done"
      ? "Downloaded ✓"
      : status === "error"
      ? "Download failed"
      : label;

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === "downloading"}
      className={`resume-btn ${heroVariant ? "is-hero" : ""} ${className}`.trim()}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" />
      </svg>
      <span>{text}</span>
    </button>
  );
};

export default ResumeDownloadButton;