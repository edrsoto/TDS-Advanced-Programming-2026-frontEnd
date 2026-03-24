import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

interface User {
    token: string;
    username: string;
}

interface UserState {
    user: User | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

interface userThunk {
    username: string;
    password: string;
}

const initialState: UserState = {
    user: null,
    status: 'idle',
    error: null,
};

export const fetchRegisterUser = createAsyncThunk(
    "user/fetchRegisterUser",
    async ({username, password}:userThunk, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:3001/users/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            
            if (!response.ok) {
                return rejectWithValue("Failed to register user");
            }
            
            const data = await response.json();
            // El backend devuelve {message, token}, necesitamos extraer el token y usar el username del request
            return {
                token: data.token,
                username: username
            };
        } catch (error) {
            return rejectWithValue("Network error");
        }
    }
);

export const fetchLoginUser = createAsyncThunk(
    "user/fetchLoginUser",
    async ({username, password}:userThunk, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:3001/users/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            
            if (!response.ok) {
                return rejectWithValue("Failed to login user");
            }
            
            const data = await response.json();
            // El backend devuelve {message, token}, necesitamos extraer el token y usar el username del request
            return {
                token: data.token,
                username: username
            };
        } catch (error) {
            return rejectWithValue("Network error");
        }
    }
);

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        addUser: (state, action: PayloadAction<User | null>) => {
            state.user = action.payload;
        },
        clearUser: (state) => {
            state.user = null;
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Register cases
            .addCase(fetchRegisterUser.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchRegisterUser.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.user = action.payload;
                state.error = null;
            })
            .addCase(fetchRegisterUser.rejected, (state, action) => {
                state.status = "failed";
                state.user = null;
                state.error = action.payload as string;
            })
            // Login cases
            .addCase(fetchLoginUser.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchLoginUser.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.user = action.payload;
                state.error = null;
            })
            .addCase(fetchLoginUser.rejected, (state, action) => {
                state.status = "failed";
                state.user = null;
                state.error = action.payload as string;
            });
    }
});

export const { addUser, clearUser } = userSlice.actions;
export default userSlice.reducer;