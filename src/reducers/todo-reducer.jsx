export const todoReducer = (state, action) => {
	const { todos } = state;
	const { type, payload } = action;

	switch (type) {
		case 'READ_TODOS': {
			return {
				...state,
				todos: payload,
			};
		}
		case 'CREATE_TODO': {
			return {
				...state,
				todos: [...todos, payload],
			};
		}
		case 'UPDATE_TODO': {
			return {
				...state,
				todos: todos.map((todo) => (todo.id === payload.id ? payload : todo)),
			};
		}
		case 'DELETE_TODO': {
			return {
				...state,
				todos: todos.filter((todo) => todo.id !== payload),
			};
		}
		case 'SET_EDDITING_ID': {
			return {
				...state,
				editingId: payload,
			};
		}
		default:
			return state;
	}
};
