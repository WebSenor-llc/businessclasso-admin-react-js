import { createSlice } from "@reduxjs/toolkit"

const dummy = { title: "Hey", message: "Please check your email." }

const initialState = {
    showNotification: false,
    notificationData: null
}

const notificationSlice = createSlice({
    name: "notificationSlice",
    initialState,
    reducers: {
        setShowNotification: (state, action) => {
            state.showNotification = action.payload
        },
        setNotificationData: (state, action) => {
            state.notificationData = action.payload
        }
    }
})

export const { setShowNotification, setNotificationData } = notificationSlice.actions
export default notificationSlice.reducer