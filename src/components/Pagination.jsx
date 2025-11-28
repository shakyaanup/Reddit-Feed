import React from 'react';

const Pagination = ({ after, onPrev, onNext, isLoading }) => {
	return (
		<div className="flex items-center gap-2 justify-center mt-4">
			<button
				onClick={onPrev}
				disabled={!after}
				className="px-4 py-2 border rounded-md disabled:opacity-50"
			>
				Prev
			</button>
			<button
				onClick={onNext}
				disabled={isLoading}
				className="px-4 py-2 rounded-md bg-blue-600 text-white disabled:opacity-50"
			>
				{isLoading ? 'Loading...' : 'Next'}
			</button>
		</div>
	)
}

export default Pagination;