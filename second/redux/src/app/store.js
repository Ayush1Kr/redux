import {configureStore} from '@reduxjs/toolkit'
import userDetail from '../feature/userSlice'

export const store = configureStore({
    reducer: {
        app:userDetail
    }
})