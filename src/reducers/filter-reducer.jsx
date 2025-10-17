export const filterReducer = (state, action) => {
	const { type, payload } = action;

	switch (type) {
		case 'SET_SEARCH_PHRASE': {
			return {
				...state,
				searchPhrase: payload,
			};
		}
		case 'SET_SORTING': {
			return {
				...state,
				isSortingEnable: !state.isSortingEnable,
			};
		}
		default:
			return state;
	}
};
