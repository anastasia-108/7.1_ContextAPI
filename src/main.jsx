import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App.jsx';
import './index.css';
import { TodoProvider, FilterProvider } from './context';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
	<React.StrictMode>
		<TodoProvider>
			<FilterProvider>
				<App />
			</FilterProvider>
		</TodoProvider>
	</React.StrictMode>,
);
