import React from "react"
import axios from "../../axiosInstance"

const paySlipData = (set, get) => ({
    data : [],
    fetchPaySlipData : async () => {
        const res = await axios("/api/payslip/pay/")
        set({ data : await res.data })
    }
    
})

export default paySlipData;
