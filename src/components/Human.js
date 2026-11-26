import { useState } from 'react';

function Human()
{
	let [human, setHuman] = useState
	(
		{
			lastName: 'Vercetty',
			firstName: 'Tommy',
			button: 'Перевести'
		}
	)
	function translate()
	{
		setHuman
			(
				{
					lastName: human.button == 'Translate' ? 'Варчетти' : 'Vercetty',
					firstName: human.button == 'Перевести' ? 'Томми' : 'Tommy',
					button: human.button == 'Translate' ? 'Перевести' : 'Translate'
				}
			)
	}
	return (
		<div>
			<div>{human.firstName} {human.lastName}</div>
			<button onClick={translate}>{ human.button }</button>
		</div>
	)
}
export default Human;