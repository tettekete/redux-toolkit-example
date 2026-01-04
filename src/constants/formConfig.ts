// formConfig.ts

export type CheckboxConfig =
{
	id: string;
	label: string;
	defaultChecked: boolean;
};

export const formConfig =
{
	checkboxesSeireiCities:
	[
		{ id: 'sapporo',     label: '札幌市',     defaultChecked: false },
		{ id: 'sendai',      label: '仙台市',     defaultChecked: true },
		{ id: 'saitama',     label: 'さいたま市', defaultChecked: false },
		{ id: 'chiba',       label: '千葉市',     defaultChecked: true },
		{ id: 'yokohama',    label: '横浜市',     defaultChecked: false },
		{ id: 'kawasaki',    label: '川崎市',     defaultChecked: true },
		{ id: 'sagamihara',  label: '相模原市',   defaultChecked: false },
		{ id: 'niigata',     label: '新潟市',     defaultChecked: true },
		{ id: 'shizuoka',    label: '静岡市',     defaultChecked: false },
		{ id: 'hamamatsu',   label: '浜松市',     defaultChecked: true },
		{ id: 'nagoya',      label: '名古屋市',   defaultChecked: false },
		{ id: 'kyoto',       label: '京都市',     defaultChecked: true },
		{ id: 'osaka',       label: '大阪市',     defaultChecked: false },
		{ id: 'sakai',       label: '堺市',       defaultChecked: true },
		{ id: 'kobe',        label: '神戸市',     defaultChecked: false },
		{ id: 'okayama',     label: '岡山市',     defaultChecked: true },
		{ id: 'hiroshima',   label: '広島市',     defaultChecked: false },
		{ id: 'kitakyushu',  label: '北九州市',   defaultChecked: true },
		{ id: 'fukuoka',     label: '福岡市',     defaultChecked: false },
		{ id: 'kumamoto',    label: '熊本市',     defaultChecked: true },
	],
} as const;

export function buildInitialCheckboxesById(
	list: readonly CheckboxConfig[]
)
{
	const byId: Record<string, boolean> = {};

	for (const item of list)
	{
		byId[item.id] = item.defaultChecked;
	}

	return byId;
}

export function getLabelById(
	id: string
): string | undefined
{
	const item = formConfig.checkboxesSeireiCities.find(
		(item) => item.id === id
	);

	return item ? item.label : undefined;
}
