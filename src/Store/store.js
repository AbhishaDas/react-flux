import { configureStore } from "@reduxjs/toolkit";
import Counter from "../Counter";
import counterReducer from "./counterSlice"

const store = configureStore({
    reducer:{
        counter: counterReducer
    }
})

export default store