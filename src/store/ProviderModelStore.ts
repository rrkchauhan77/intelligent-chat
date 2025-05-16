import { create } from 'zustand';
import { AI_PROVIDERS } from '../types/ai-providers';

interface ProviderModelState {
  provider: string;
  model: string;
  setProvider: (provider: string) => void;
  setModel: (model: string) => void;
}

const defaultProvider = AI_PROVIDERS[0].value;
const defaultModel = AI_PROVIDERS[0].models[0].value;

export const useProviderModelStore = create<ProviderModelState>((set, get) => ({
  provider: defaultProvider,
  model: defaultModel,
  setProvider: (provider) => {
    const providerObj = AI_PROVIDERS.find((p) => p.value === provider);
    set({
      provider,
      model: providerObj ? providerObj.models[0].value : '',
    });
  },
  setModel: (model) => set({ model }),
}));
