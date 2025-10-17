import { useEffect, useRef, useState } from 'react';
import styles from './control-panel.module.css';
import { debounce } from '../../utils';
import { useTodos, useFilters } from '../../context';

export const ControlPanel = () => {
	const { addTodo } = useTodos();
	const { isSortingEnable, searchPhrase, setSearchPhrase, setSorting } = useFilters();

	const [localSearch, setLocalSearch] = useState(searchPhrase);
	const debouncedSetSearch = useRef(
		debounce((value) => {
			setSearchPhrase(value);
		}, 300),
	);

	useEffect(() => {
		debouncedSetSearch.current(localSearch);
	}, [localSearch]);

	return (
		<div className={styles.controlPanel}>
			<input
				className={styles.search}
				type="text"
				placeholder="Поиск..."
				value={localSearch}
				onChange={({target}) => setLocalSearch(target.value)}
			/>
			<input
				className={styles.sortingButton}
				type="checkbox"
				checked={isSortingEnable}
				onChange={setSorting}
			/>
			<button className={styles.addButton} onClick={addTodo}>
				Добавить
			</button>
		</div>
	);
};
