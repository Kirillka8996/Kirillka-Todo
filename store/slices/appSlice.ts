import {createSlice} from "@reduxjs/toolkit";

export enum Lang {
    EN = 'en',
    RU = 'ru'
}

export interface AppState {
    lang: Lang
}

const initialState = {
    lang: Lang.EN
}

export interface UpdateAppSettingsPayload {
    lang: Lang
}

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        updateLangSettings: (state, action) => {
            const {lang} = action.payload
            state.lang = lang
        }
    }
})

export const {updateLangSettings} = appSlice.actions

export const selectAppSetting = (state: { app: AppState }): AppState => state.app
export default appSlice.reducer