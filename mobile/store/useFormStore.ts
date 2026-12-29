import { create } from 'zustand';
import { Vehicle, Auction, DamageInfo } from '../types';

interface FormState {
  vehicle: Vehicle;
  auction: Auction;
  damage: DamageInfo;
  setVehicleField: <K extends keyof Vehicle>(key: K, value: Vehicle[K]) => void;
  setAuctionField: <K extends keyof Auction>(key: K, value: Auction[K]) => void;
  setDamageField: <K extends keyof DamageInfo>(key: K, value: DamageInfo[K]) => void;
  setVehicle: (vehicle: Vehicle) => void;
  setAuction: (auction: Auction) => void;
  setDamage: (damage: DamageInfo) => void;
  resetForm: () => void;
}

const initialState = {
  vehicle: {},
  auction: {},
  damage: {}
};

export const useFormStore = create<FormState>((set) => ({
  ...initialState,
  
  setVehicleField: (key, value) => 
    set((state) => ({ 
      vehicle: { ...state.vehicle, [key]: value } 
    })),
    
  setAuctionField: (key, value) => 
    set((state) => ({ 
      auction: { ...state.auction, [key]: value } 
    })),

  setDamageField: (key, value) => 
    set((state) => ({ 
      damage: { ...state.damage, [key]: value } 
    })),

  setVehicle: (vehicle) => set(() => ({ vehicle })),
  setAuction: (auction) => set(() => ({ auction })),
  setDamage: (damage) => set(() => ({ damage })),

  resetForm: () => set(initialState)
}));
