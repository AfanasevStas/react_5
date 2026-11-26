import { useState } from 'react';

function Counter()
{
	let [counter, setCounter] = useState(0);
	let increment = () => setCounter(counter + 1);
	let decrement = () => setCounter(counter - 1);
	return (
		<div>
			<h2>Counter: {counter}</h2>
			<button onClick={ increment }>+</button>
			<button onClick={ decrement }>-</button>
		</div>
	)
}
export default Counter;