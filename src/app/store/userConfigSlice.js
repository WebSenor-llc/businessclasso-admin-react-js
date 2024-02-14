import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    data: null,
}

const userConfigSlice = createSlice({
    name: 'userConfig',
    initialState,
    reducers: {
        setUserConfig: (state, action) => {
            state.data = action.payload
        },
    }
})

export const { setUserConfig } = userConfigSlice.actions
export default userConfigSlice.reducer