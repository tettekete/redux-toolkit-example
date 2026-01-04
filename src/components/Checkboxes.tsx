import { useDispatch, useSelector } from 'react-redux';
import { formConfig ,type CheckboxConfig} from '../constants/formConfig';
import type { RootState ,AppDispatch } from '../store/store';
import { toggle } from '../store/checkboxesSlice';

function Checkboxes()
{
	const checkedMap = useSelector(
    (state:RootState) => state.checkboxes.byId
	);

	const dispatch = useDispatch<AppDispatch>();

	const onChangeHandler = ( item: CheckboxConfig ) =>
	{
		dispatch(toggle({id: item.id}));
	};

	return (
		<>
			{
				formConfig.checkboxesSeireiCities.map((item)=>
				{
					const checked = checkedMap[item.id];
					return (
						<div key={item.id}>
							<input
								type="checkbox"
								id={item.id}
								checked={checked}
								onChange={()=>{onChangeHandler( item )}}/>
							<label htmlFor={item.id}>{item.label}</label>
						</div>
					)
				})
			}
		</>
	)
}

export default Checkboxes;
