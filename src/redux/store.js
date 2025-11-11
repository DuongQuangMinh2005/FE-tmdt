import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './slides/counterSlide'
import userReducer from './slides/userSlide'

const store = configureStore({
    reducer: {
        counter: counterReducer,
        user: userReducer
    },
})

export default store;