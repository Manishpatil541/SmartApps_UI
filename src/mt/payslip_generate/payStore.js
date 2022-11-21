import create from "zustand";
import PaySlipData from "./paySlipData";

const useStore = create((set, get) => ({
    ...PaySlipData(set,get),
}));


export default useStore;