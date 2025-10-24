import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk for login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async ({ authId, password }, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                "https://tatvagyan.co.in/nipun/authUser",
                { appType: "web", authId, password },
                {
                    headers: {
                        "api-key":
                            "2f5a9e4f965022c43f2c91836ee2278d0f5b20b5cb1144e77f7ec7533e771b01",
                        "Content-Type": "application/json",
                    },
                }
            );
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response.data || "Login failed");
        }
    }
);

// Initial state: try to load from sessionStorage
const initialState = {
    user: sessionStorage.getItem("userData")
        ? JSON.parse(sessionStorage.getItem("userData"))
        : null,
    isLoading: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.error = null;
            sessionStorage.removeItem("authToken");
            sessionStorage.removeItem("userData");
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.userData;

                // Store user data & token in sessionStorage
                sessionStorage.setItem("authToken", action.payload.accessToken);
                sessionStorage.setItem(
                    "userData",
                    JSON.stringify(action.payload.userData)
                );
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
