import { createContext, useContext, useState, useEffect } from 'react';
import { createTodo, readTodos, updateTodo, deleteTodo } from '../api';
import { todoReducer } from '../reducers';
import { todoInitialState } from '../constants';

export const TodoContext = createContext(null);

export const useTodos = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
	useEffect(() => {
		readTodos().then((loadedTodos) =>
			dispatch({ type: 'READ_TODOS', payload: loadedTodos }),
		);
	}, []);

	const [state, setState] = useState(todoInitialState);

	const dispatch = (action) => {
		setState((prev) => todoReducer(prev, action));
	};

	const addTodo = () => {
		createTodo({ title: '', completed: false }).then((newTodo) => {
			dispatch({ type: 'CREATE_TODO', payload: newTodo });
			dispatch({ type: 'SET_EDDITING_ID', payload: newTodo.id });
		});
	};

	const toggleComplete = (id, title, newCompleted) => {
		updateTodo({ id, title, completed: newCompleted }).then((updatedTodo) => {
			dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
		});
	};

	const changeTodoTitle = (id, newTitle, completed) => {
		updateTodo({ id, title: newTitle, completed }).then((updatedTodo) => {
			dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
		});
	};

	const removeTodo = (id) => {
		deleteTodo(id).then(() => {
			dispatch({ type: 'DELETE_TODO', payload: id });
		});
	};

	const setEditingId = (id) => {
		dispatch({ type: 'SET_EDDITING_ID', payload: id });
	};

	const clearEdditingId = () => {
		dispatch({ type: 'SET_EDDITING_ID', payload: null });
	};

	return (
		<TodoContext.Provider
			value={{
				todos: state.todos,
				editingId: state.editingId,
				addTodo,
				toggleComplete,
				changeTodoTitle,
				removeTodo,
				setEditingId,
				clearEdditingId,
			}}
		>
			{children}
		</TodoContext.Provider>
	);
};
