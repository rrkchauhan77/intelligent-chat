"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ControlledDialog from "@/components/ControlledDialog";

const AddApiKeys = () => {
  // State to manage the modal visibility
  const [isOpen, setIsOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(""); // Track the API key input value
  const [isLoading, setIsLoading] = useState(false); // Track loading state while saving

  // Open modal function
  const openModal = () => {
    setIsOpen(true);
  };

  // Close modal function
  const closeModal = () => {
    setApiKeyInput(""); // Clear the input value
    setIsOpen(false);
  };

  // Handle API Key save
  const handleApiKeySave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKeyInput.trim()) return;

    setIsLoading(true);

    // Simulate saving the API key (e.g., localStorage or API call)
    setTimeout(() => {
      console.log("API Key Saved:", apiKeyInput);
      setIsLoading(false);
      closeModal(); // Close modal after saving
    }, 1000);
  };

  return (
    <div className="flex flex-col space-y-2">
      {/* Add API Key Button */}
      <div className="flex items-center justify-between w-full">
        <Label htmlFor="functional" className="flex flex-col space-y-1">
          <span className="font-normal text-sm">Add Api Key</span>
        </Label>
        <Button
          variant="outline"
          size="sm"
          onClick={openModal} // Open modal when clicked
        >
          Add Api Key +
        </Button>
      </div>

      {/* ControlledDialog Modal */}
      <ControlledDialog
        open={isOpen}
        onClose={closeModal}
        title="Enter your API Key"
        footer={null}
        size="md" // Increased width to medium
      >
        <p className="mb-4 text-sm text-muted-foreground">
          You need an API Key to use the new AI.
        </p>
        <form onSubmit={handleApiKeySave}>
          <div className="mb-4">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Enter your API Key"
              className="w-full rounded-md border border-gray-800 bg-background px-3 py-2 focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !apiKeyInput.trim()}
            className="w-full rounded-md border border-gray-500 bg-white px-4 py-2 hover:text-white text-black cursor-pointer transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2  ">
                <svg
                  className="h-4 w-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </span>
            ) : (
              <span className="hover:text-white">Save API Key</span>
            )}
          </button>
        </form>
      </ControlledDialog>
    </div>
  );
};

export default AddApiKeys;
