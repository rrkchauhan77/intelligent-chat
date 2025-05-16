"use client";

import React, { useState, useRef, useEffect } from "react";
import { useClickOutside } from "@/utils/handleClickOutside";

export default function ApiKeyModal() {
  const [isOpen, setIsOpen] = useState(false); 
  const [apiKeyInput, setApiKeyInput] = useState(""); 
  const [isLoading, setIsLoading] = useState(false); 
  const modalRef = useRef<HTMLDivElement>(null); 

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  useClickOutside(modalRef, closeModal); 

  // Handle saving the API key
  const handleApiKeySave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKeyInput.trim()) return;

    setIsLoading(true);

    // Simulate saving the API key (e.g., localStorage or API call)
    setTimeout(() => {
      console.log("API Key Saved:", apiKeyInput); // Here, can replace it with actual API saving logic
      setIsLoading(false);
      closeModal(); 
    }, 1000);
  };

  if (!isOpen) {
    return null; 
  }

  return (
    <div>
      {/* Button to open the modal */}
      <button
        onClick={openModal}
        className="px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        Open API Key Modal
      </button>

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
        onClick={closeModal} 
      >
        <div
          ref={modalRef}
          className="w-full max-w-md overflow-hidden rounded-lg border border-gray-800 bg-background shadow-lg p-6"
          onClick={(e) => e.stopPropagation()} 
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Enter your API Key</h2>
            <button
              onClick={closeModal}
              className="rounded-md cursor-pointer p-1 text-muted-foreground hover:bg-gray-800"
              title="Close"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">
            You need an API Key to use GPT-4o. Your API Key is stored locally on
            your browser and never sent anywhere else.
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
              className="w-full rounded-md bg-white px-4 py-2 text-black cursor-pointer transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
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
                "Save API Key"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
