import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
export const fetchUsers = createAsyncThunk ("users/fetchUsers",async()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data= await res.json()
    return data
});

const userSlice = createSlice({
    name : "users",
    initialState:{
        data :[],
        loading : true,
        error : null,
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(fetchUsers.pending,(state)=>{
            state.loading = true;
            state.error= null ;
        })
        .addCase(fetchUsers.fulfilled,(state, action) =>{
            state.loading = false; 
            state.data = action.payload;  
        })
        .addCase(fetchUsers.rejected,(state,action) =>{
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export default userSlice.reducer