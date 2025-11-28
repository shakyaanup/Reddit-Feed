import React, { useState, useEffect, useCallback } from 'react';
import PostCard from './PostCard';
import { fetchPost } from '../api/reddit';
import Pagination from './Pagination';

const Feed = ({query}) => {
	const [ posts, setPosts ] = useState([]);
	const [ isLoading, setIsLoading ] = useState(false);
	const [ error, setError ] = useState(null);
	const [ after, setAfter ] = useState(null);

	const load = useCallback(async ({ afterCursor = null, reset = false } = {}) => {
		setError(null)
		setIsLoading(true)
		try {
			const { posts: newPosts, after: newAfter } = await fetchPost({ limit: 8, after: afterCursor, q: query })
			setPosts(prev => (reset ? newPosts : [...prev, ...newPosts]))
			setAfter(newAfter)
		} catch (err) {
			setError(err.message)
		} finally {
			setIsLoading(false)
		}
	}, [query])

	// when query changes, erset to first page
	useEffect(() => {
		setPosts([]);
		setAfter(null);
		load({ afterCursor: null, reset: false })
	}, [query, load])

	const handleNext = () => {
		if(!after) return
		load({ afterCursor: after, reset: false })
	}

	const handlePrev = () => {
		setPosts([])
		setAfter(null)
		load({ afterCursor: null, reset: true })
	}

	return (
		<section>
			{ error && <div className="text-red-600 mb-4">{error}</div> }

			<div className="grid gap-4">
				{ posts.map(post => (
					<PostCard key={post.id} post={post} />
				))}
			</div>

			<Pagination after={after} onPrev={handlePrev} onNext={handleNext} isLoading={isLoading} />

			<div className="text-center text-xs text-gray-500">{ isLoading ? 'Loading posts...' : `Showing ${posts.length} posts` }</div>
		</section>
		
	);
}

export default Feed;