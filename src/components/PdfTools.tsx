import { useState, useRef } from "react";
import { FileText, Upload, Download, Trash2, Eye, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePdfTools } from "@/hooks/usePdfTools";

const PdfTools = () => {
  const {
    pdfFiles,
    selectedPdf,
    setSelectedPdf,
    uploadPdf,
    removePdf,
    downloadPdf,
    clearAll,
  } = usePdfTools();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadPdf(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadPdf(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            PDF Tools
          </h2>
          {pdfFiles.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAll}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Upload Area */}
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
            isDragging ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
          )}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
          />
          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Drop PDF here or click to upload
          </p>
          <p className="text-xs text-muted-foreground mt-1">Max 10MB</p>
        </div>
      </div>

      {/* PDF List */}
      <div className="flex-1 overflow-y-auto p-4">
        {pdfFiles.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">No PDFs uploaded yet</p>
            <p className="text-muted-foreground text-xs mt-1">
              Upload a PDF to view and manage it
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pdfFiles.map((pdf) => (
              <div
                key={pdf.id}
                className={cn(
                  "bg-secondary rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-colors",
                  selectedPdf?.id === pdf.id && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedPdf(pdf)}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{pdf.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {pdf.createdAt.toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPdf(pdf);
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadPdf(pdf);
                    }}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePdf(pdf.id);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PDF Viewer */}
      {selectedPdf && (
        <div className="border-t border-border p-4 bg-background/50">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium truncate">{selectedPdf.name}</p>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setSelectedPdf(null)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
            <iframe
              src={selectedPdf.url}
              className="w-full h-full"
              title={selectedPdf.name}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PdfTools;
