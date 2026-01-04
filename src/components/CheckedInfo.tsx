
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import type {RootState} from '../store/store';
import { getLabelById} from '../constants/formConfig';

// useSelector の中にこの実装を書くと毎回 filter が走り
// 再レンダリングがキックされてしまうため実装を外出しにする。
// const selectCheckedIds =
//   (state: RootState) =>
//     Object.keys(state.checkboxes.byId)
//       .filter(id => state.checkboxes.byId[id]);
// → 同じ呼び出しで異なる参照を返すためワーニングが出てしまう
// ので↓の方法を使う

// state.checkboxes.byId のリファレンスを返す
const selectCheckboxesById =
  (state: RootState) => state.checkboxes.byId;

// byID が変わったら新しいリストを返す
const selectCheckedIds = createSelector(
  [selectCheckboxesById],
  (byId) =>
    Object.keys(byId).filter(id => byId[id])
);
	
function CheckedInfo()
{
	const checkedIds = useSelector( selectCheckedIds );

	return(
		<pre>{
			checkedIds.map((cityId)=>
			{
				return getLabelById( cityId ) ?? 'unknown';
			})
			.join(',')
		}</pre>
	)
}

export default CheckedInfo;