// 例として{チェックボックス名}=boolean を扱う Slice のサンプル
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { formConfig, buildInitialCheckboxesById } from '../constants/formConfig';

// 本 Slice が扱うデータの型定義
type CheckboxesState =
{
	byId: Record<string, boolean>;
};

// ↑ の型でデフォルトオブジェクトを作成
const initialState: CheckboxesState =
{
	byId: buildInitialCheckboxesById(formConfig.checkboxesSeireiCities)
};

export const checkboxesSlice = createSlice(
{
	name: 'checkboxes',		// このスライスの名前
	initialState,			// 初期値
	reducers:
	{
		setChecked(
			state,
			action: PayloadAction<{ id: string; checked: boolean }>
		)
		{
			state.byId[action.payload.id] = action.payload.checked;
		},
		
		toggle( state, action: PayloadAction<{ id: string }> )
		{
			const id = action.payload.id;
			state.byId[id] = !state.byId[id];
		},
		// まずこの書き方は ES6 で導入された仕様で toggle: function(){〜} の省略記法
		// したがって toggle という関数名に見えるものは実際にはプロパティー名。
		// そしてこのプロパティー名は：
		// checkboxesSlice.actions.toggle として格納される（中身は関数）
		// また action.type の後半（suffix）としても使われる
		// action.type = "${slice.name}/toggle"
	},
});

export const { setChecked ,toggle } = checkboxesSlice.actions;
export default checkboxesSlice.reducer;// reducer 関数だけを export する。
