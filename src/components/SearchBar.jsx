import React from 'react';

const SearchBar = ({ value, onChange, onSubmit }) => {
	const handleSubmit = (e) => {
		e.preventDefault();
		onSubmit();
	}

	const handleChange = (e) => {
		onChange(e.target.value);
	}

	return (
		<form
			onSubmit={handleSubmit} 
			className="flex gap-2 mb-10">
			<input
				type="text"
				placeholder="Search here..."
				className="px-3 py-2 border rounded-md shadow-sm w-64 rounded-md"
				onChange={handleChange}
			/>
			<button
				className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
			>Search</button>
		</form>
	);
}

export default SearchBar;