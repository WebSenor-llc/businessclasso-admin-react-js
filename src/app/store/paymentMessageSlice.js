import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: null,
    showModal: false,
    navigation: null
}

const paymentMessageSlice = createSlice({
    name: 'paymentMessage',
    initialState,
    reducers: {
        setPaymentMessageData: (state, action) => {
            state.data = action.payload
        },
        setShowPaymentMessageModal: (state, action) => {
            state.showModal = action.payload
        },
        setPaymentNavigation: (state, action) => {
            state.navigation = action.payload
        }
    }
})

export const { setPaymentMessageData, setShowPaymentMessageModal, setPaymentNavigation } = paymentMessageSlice.actions
export default paymentMessageSlice.reducer