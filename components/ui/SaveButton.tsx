"use client";

import { FiBookmark } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toggleSavedCollege, useSavedIds } from "@/lib/saved-store";

interface SaveButtonProps {
  collegeId: string;
  /** @deprecated Saved state is now read from localStorage automatically. */
  initialSaved?: boolean;
  variant?: "default" | "icon";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  onSaveChange?: (saved: boolean) => void;
}

export function SaveButton({
  collegeId,
  variant = "default",
  size = "default",
  className,
  onSaveChange,
}: SaveButtonProps) {
  const savedIds = useSavedIds();
  const isSaved = savedIds.includes(collegeId);

  const handleSave = () => {
    const nextSaved = toggleSavedCollege(collegeId);
    onSaveChange?.(nextSaved);
  };

  if (variant === "icon") {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={handleSave}
        className={cn(
          "transition-colors",
          isSaved && "text-primary",
          className
        )}
        aria-pressed={isSaved}
        aria-label={isSaved ? "Remove from saved" : "Save college"}
      >
        <FiBookmark
          className={cn(
            "h-5 w-5 transition-all",
            isSaved && "fill-current"
          )}
        />
      </Button>
    );
  }

  return (
    <Button
      variant={isSaved ? "default" : "outline"}
      size={size}
      onClick={handleSave}
      className={cn("gap-2", className)}
      aria-pressed={isSaved}
    >
      <FiBookmark
        className={cn(
          "h-4 w-4 transition-all",
          isSaved && "fill-current"
        )}
      />
      {isSaved ? "Saved" : "Save College"}
    </Button>
  );
}
