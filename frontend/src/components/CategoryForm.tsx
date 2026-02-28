import React, { useState } from "react";
import { TextField, Button } from "../vibes";
import { createCategory } from "../services/api";
import { COLORS } from "../constants/colors";

interface CategoryFormProps {
  onSuccess: (newCategory: { id: number; name: string }) => void;
  onCancel: () => void;
}

export function CategoryForm({ onSuccess, onCancel }: CategoryFormProps) {
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const newCategory = await createCategory(name.trim());
      onSuccess(newCategory);
    } catch (err: any) {
      setError(err.message || "Failed to create category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    border: `1px solid ${COLORS.border}`,
    borderRadius: "0.375rem",
    padding: "0.75rem",
    backgroundColor: COLORS.background.card,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
  };

  return (
    <div style={containerStyle}>
      <TextField
        label="New Category"
        type="text"
        placeholder="e.g. Pet Supplies"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (error) setError(null);
        }}
        error={error || undefined}
        fullWidth
      />

      <div style={buttonGroupStyle}>
        <Button
          type="button"
          variant="primary"
          size="small"
          disabled={isSubmitting || !name.trim()}
          onClick={handleCreate}
        >
          {isSubmitting ? "Creating..." : "Create"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="small"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
