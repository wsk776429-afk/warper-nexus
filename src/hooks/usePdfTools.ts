import { useState, useCallback } from "react";
import { toast } from "sonner";

export interface PdfFile {
  id: string;
  name: string;
  file: File;
  url: string;
  createdAt: Date;
}

export const usePdfTools = () => {
  const [pdfFiles, setPdfFiles] = useState<PdfFile[]>([]);
  const [selectedPdf, setSelectedPdf] = useState<PdfFile | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const uploadPdf = useCallback((file: File) => {
    if (file.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return null;
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error("File size must be less than 10MB");
      return null;
    }

    const newPdf: PdfFile = {
      id: crypto.randomUUID(),
      name: file.name,
      file,
      url: URL.createObjectURL(file),
      createdAt: new Date(),
    };

    setPdfFiles((prev) => [newPdf, ...prev]);
    setSelectedPdf(newPdf);
    toast.success("PDF uploaded successfully");
    return newPdf;
  }, []);

  const removePdf = useCallback((id: string) => {
    setPdfFiles((prev) => {
      const pdf = prev.find((p) => p.id === id);
      if (pdf) {
        URL.revokeObjectURL(pdf.url);
      }
      return prev.filter((p) => p.id !== id);
    });
    
    setSelectedPdf((prev) => (prev?.id === id ? null : prev));
    toast.success("PDF removed");
  }, []);

  const downloadPdf = useCallback((pdf: PdfFile) => {
    const link = document.createElement("a");
    link.href = pdf.url;
    link.download = pdf.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Download started");
  }, []);

  const clearAll = useCallback(() => {
    pdfFiles.forEach((pdf) => URL.revokeObjectURL(pdf.url));
    setPdfFiles([]);
    setSelectedPdf(null);
  }, [pdfFiles]);

  return {
    pdfFiles,
    selectedPdf,
    isProcessing,
    setSelectedPdf,
    uploadPdf,
    removePdf,
    downloadPdf,
    clearAll,
    setIsProcessing,
  };
};
