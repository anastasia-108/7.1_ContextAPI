import styles from './App.module.css';
import { ControlPanel, Todo } from './components';
import { useTodos, useFilters } from './context';

export const App = () => {
	const {
		todos,
		editingId,
		toggleComplete,
		removeTodo,
		setEditingId,
	} = useTodos();

	const { searchPhrase, isSortingEnable } = useFilters();

	const filteredTodosOnSearchPhrase = todos.filter((todo) =>
		todo.title.toLowerCase().includes(searchPhrase.toLowerCase()),
	);

	const displayedTodos = isSortingEnable
		? [...filteredTodosOnSearchPhrase].sort((a, b) =>
				a.title.toUpperCase().localeCompare(b.title.toUpperCase()),
			)
		: filteredTodosOnSearchPhrase;

	return (
		<div className={styles.app}>
			<ControlPanel />
			{displayedTodos.map(({ id, title, completed }) => (
				<Todo
					key={id}
					id={id}
					title={title}
					completed={completed}
					editingId={editingId === id}
					toggleComplete={() => toggleComplete(id, title, !completed)}
					editTodo={() => setEditingId(id)}
					removeTodo={() => removeTodo(id)}
				/>
			))}
		</div>
	);
};
