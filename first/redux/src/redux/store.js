import {configureStore} from '@reduxjs/toolkit'
import counterReducer from '../feature/counter/Slice.jsx'

export const store = configureStore({
    reducer:{
        counter: counterReducer
    }
})