import { useEffect, useRef } from 'react';
import styles from './todo.module.css';
import { useTodos } from '../../context';

export const Todo = ({
	id,
	title,
	completed,
	editingId,
	toggleComplete,
	editTodo,
	removeTodo,
}) => {
	const inputRef = useRef(null);

	useEffect(() => {
		if (editingId && inputRef.current) {
			inputRef.current.focus();
		}
	}, [editingId]);

	const { changeTodoTitle, clearEdditingId } = useTodos();

	return (
		<div className={styles.todo}>
			<input
				className={styles.checkbox}
				type="checkbox"
				checked={completed}
				onChange={toggleComplete}
			/>
			<div className={styles.todoTitle}>
				{editingId ? (
					<input
						type="text"
						value={title}
						onChange={({ target }) => changeTodoTitle(id, target.value, completed)}
						ref={inputRef}
					/>
				) : (
					<div onClick={editTodo}>{title}</div>
				)}
			</div>
			<div className={styles.todoButton}>
				{editingId ? (
					<button onClick={clearEdditingId}>Сохранить</button>
				) : (
					<button onClick={editTodo}>Редактировать</button>
				)}
				<button onClick={removeTodo}>Удалить</button>
			</div>
		</div>
	);
};
