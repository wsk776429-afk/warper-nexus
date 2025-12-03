import { useState, useCallback } from "react";
import { toast } from "sonner";

export interface EnhancedPhoto {
  id: string;
  originalUrl: string;
  enhancedUrl: string | null;
  prompt: string;
  status: "pending" | "processing" | "completed" | "error";
  createdAt: Date;
}

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/enhance-photo`;

export const usePhotoEnhance = () => {
  const [photos, setPhotos] = useState<EnhancedPhoto[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const enhancePhoto = useCallback(async (file: File, prompt: string) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return null;
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast.error("Image size must be less than 5MB");
      return null;
    }

    setIsProcessing(true);

    // Convert file to base64
    const reader = new FileReader();
    const base64Promise = new Promise<string>((resolve, reject) => {
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const base64 = await base64Promise;

    const newPhoto: EnhancedPhoto = {
      id: crypto.randomUUID(),
      originalUrl: URL.createObjectURL(file),
      enhancedUrl: null,
      prompt,
      status: "processing",
      createdAt: new Date(),
    };

    setPhotos((prev) => [newPhoto, ...prev]);

    try {
      const response = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          image: base64,
          prompt: prompt || "Enhance this image, improve quality, colors, and sharpness",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to enhance image");
      }

      const data = await response.json();

      setPhotos((prev) =>
        prev.map((p) =>
          p.id === newPhoto.id
            ? { ...p, enhancedUrl: data.image, status: "completed" }
            : p
        )
      );

      toast.success("Photo enhanced successfully!");
      return { ...newPhoto, enhancedUrl: data.image };
    } catch (error) {
      console.error("Enhancement error:", error);
      setPhotos((prev) =>
        prev.map((p) =>
          p.id === newPhoto.id ? { ...p, status: "error" } : p
        )
      );
      toast.error("Failed to enhance photo");
      return null;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const removePhoto = useCallback((id: string) => {
    setPhotos((prev) => {
      const photo = prev.find((p) => p.id === id);
      if (photo) {
        URL.revokeObjectURL(photo.originalUrl);
      }
      return prev.filter((p) => p.id !== id);
    });
    toast.success("Photo removed");
  }, []);

  const downloadPhoto = useCallback((photo: EnhancedPhoto, type: "original" | "enhanced") => {
    const url = type === "enhanced" ? photo.enhancedUrl : photo.originalUrl;
    if (!url) {
      toast.error("No image to download");
      return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = `${type}-${photo.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Download started");
  }, []);

  const clearAll = useCallback(() => {
    photos.forEach((photo) => URL.revokeObjectURL(photo.originalUrl));
    setPhotos([]);
  }, [photos]);

  return {
    photos,
    isProcessing,
    enhancePhoto,
    removePhoto,
    downloadPhoto,
    clearAll,
  };
};
