import { configureStore } from '@reduxjs/toolkit';
import checkboxesReducer from './checkboxesSlice';

export const store = configureStore(
{
	reducer:
	{
		checkboxes: checkboxesReducer,
		// state.checkboxes の reducer は checkboxesSlice.reducer である、
		// という宣言
		// 他にもプロパティがある場合↓のように書く（もちろん事前の slice 定義は必要）
		// filters: filtersReducer,
		// ui: uiReducer,
		// users: usersReducer,
	},

	// 追加 middleware が欲しい時はここに書く（最低限必要なものはデフォルトで入ってるので通常不要）
	// middleware: (getDefaultMiddleware) =>
	// 	getDefaultMiddleware().concat(myMiddleware),
});

// 以下は定型の型 export で store に関する型を export するコード。
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;// のちに dispatch 関数を取得するのに必要
