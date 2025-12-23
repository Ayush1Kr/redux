import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getUser = createAsyncThunk("getuser",async(_,{rejectvalue})=>{
    
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Failed to fetch user");
        }

        return await response.json();

    }
    catch(e){
        return rejectvalue(e.message);
    }
})


export const userDetail = createSlice({
    name: "userDetail",
    initialState: {
        user:[],
        loading: false,
        error: null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getUser.pending,(state)=>{
            state.loading=true,
            state.error = null
        }),
        builder.addCase(getUser.fulfilled, (state,action)=>{
            state.loading = false,
            state.user = action.payload
        }),
        builder.addCase(getUser.rejected, (state,action)=>{
            state.loading= true,
            state.error = action.payload|| action.error.message;
        })
    }
})

export default userDetail.reducer;