import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    noteSolved: false,
    deskSolved: false,
    bookShelfSolved: false,
    frameSolved: false,
}

export const gameSlice = createSlice ({
    name : 'game',
    initialState,
    reducers: {
        solveNote:(state) => {
            state.noteSolved = true
        },
        solveDesk:(state) => {
            state.deskSolved = true
        },
        solveBookShelf: (state) => {
            state.bookShelfSolved = true
        },
        solveFrame: (state) => {
            state.frameSolved = true
        },
        resetGame: (state) => {
            state.noteSolved = false;
            state.deskSolved = false;
            state.bookShelfSolved = false;
            state.frameSolved = false
        },
    }
})

export const {solveNote, solveDesk, solveBookShelf,solveFrame ,resetGame} = gameSlice.actions
export default gameSlice.reducer