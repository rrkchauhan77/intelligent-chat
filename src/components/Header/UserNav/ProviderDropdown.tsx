"use client";

import { AI_PROVIDERS } from "@/types/ai-providers";
import { useProviderModelStore } from "@/store/ProviderModelStore";

export default function ProviderDropdown({ className = "" }: { className?: string }) {
  const provider = useProviderModelStore((s) => s.provider);
  const setProvider = useProviderModelStore((s) => s.setProvider);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label className="text-xs font-medium" htmlFor="header-provider-select">Provider:</label>
      <select
        id="header-provider-select"
        title="AI Provider"
        className="border rounded px-2 py-1"
        value={provider}
        onChange={(e) => setProvider(e.target.value)}
      >
        {AI_PROVIDERS.map((provider) => (
          <option key={provider.value} value={provider.value}>
            {provider.name}
          </option>
        ))}
      </select>
    </div>
  );
}
