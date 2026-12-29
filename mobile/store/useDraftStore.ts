import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Draft {
  id: string;
  brand: string;
  model: string;
  year: string;
  date: string;
  price: string;
  image: string;
  // Daha fazla alan eklenebilir
}

interface DraftState {
  drafts: Draft[];
  addDraft: (draft: Omit<Draft, 'id' | 'date'>) => void;
  removeDraft: (id: string) => void;
}

export const useDraftStore = create<DraftState>()(
  persist(
    (set) => ({
      drafts: [],
      
      addDraft: (draftData) => {
        set((state) => {
          const newDraft: Draft = {
            ...draftData,
            id: Date.now().toString(),
            date: new Intl.DateTimeFormat('tr-TR', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit' 
            }).format(new Date()),
          };
          return { drafts: [newDraft, ...state.drafts] };
        });
      },

      removeDraft: (id) => {
        set((state) => ({
          drafts: state.drafts.filter((draft) => draft.id !== id),
        }));
      },
    }),
    {
      name: 'hizli-ihale-drafts',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
