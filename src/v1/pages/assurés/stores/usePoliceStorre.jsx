import { create } from "zustand";
import api from "../../../services/api"

const usePoliceStore = create((set) => ({
    polices :  [],
    police : null,
    loading : true,

    fetchPolices : async () => {
        try {
            const {data} = await api.get("polices/list-all-polices");
            if(data.success) set({polices:data.data});
            else set({polices:[]});
        } catch (error) {
            set({polices:[]})
        }
    },

    fetchPolice : async (credential) => {
        try {
            const {data} = await api.get("polices/get-police-data",{credential});
            if (data.success) set({police:data.data})
            else set({police:null})
        } catch (error) {
            set({police:null})
        }
    }

}))

export default usePoliceStore;