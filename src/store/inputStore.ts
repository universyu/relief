import { create } from 'zustand'

interface InputStoreStates {
  inputImg: string
  setInputImg: (img: string) => void
}

const initStates: Pick<InputStoreStates, 'inputImg'> = {
  inputImg: '',
}

export const useInputStore = create<InputStoreStates>((set) => ({
  ...initStates,
  setInputImg: (img: string) => set({ inputImg: img }),
}))