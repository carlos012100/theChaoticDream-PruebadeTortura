import { create } from 'zustand'
import { clanInterfaz } from './clanInterfaz'

interface PlayerStore {
    clan: clanInterfaz | undefined
    setClan: (clan: clanInterfaz) => void,

    kingdomClans: clanInterfaz[];
    SetKingdomClans: (kingdomClans: clanInterfaz[]) => void;

}


export const usePlayerStore = create<PlayerStore>((set) => ({
    clan: undefined,
    setClan: (clan) => set({ clan }),

    kingdomClans: [],
    SetKingdomClans: (kingdomClans) => set({ kingdomClans }),



}))


