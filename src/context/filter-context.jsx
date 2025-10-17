import { createContext, useContext, useState } from 'react';
import { filterReducer } from '../reducers';
import { filterInitialState } from '../constants';

export const FilterContext = createContext(null);

export const useFilters = () => useContext(FilterContext);

export const FilterProvider = ({ children }) => {
	const [state, setState] = useState(filterInitialState);

	const dispatch = (action) => {
		setState((prev) => filterReducer(prev, action));
	};

	const setSearchPhrase = (phrase) => {
		dispatch({ type: 'SET_SEARCH_PHRASE', payload: phrase });
	};

	const setSorting = () => {
		dispatch({ type: 'SET_SORTING' });
	};

	return (
		<FilterContext.Provider
			value={{
				isSortingEnable: state.isSortingEnable,
				searchPhrase: state.searchPhrase,
				setSearchPhrase,
				setSorting,
			}}
		>
			{children}
		</FilterContext.Provider>
	);
};
