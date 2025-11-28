import axios from 'axios';


const redditAPI = axios.create({
	baseURL: '/reddit',
	timeout: 10000,
	headers: { Accept: 'application/json' }
});

export async function fetchPost({ subreddit = 'r/popular', limit = 10, after = null, q = '' } = {}) {
	try {
		const params = { limit }
		if (after) params.after = after

		// if search query provided, all /search.json
		if (q && q.trim()) {
			params.q = q.trim()
			params.restrict_sr = false
			const res = await redditAPI.get('/search.json', {params})
			const data = res.data.data
			const posts = (data.children || []).map(c => c.data)
			return { posts, after: data.after, before: data.before }
		}

		// Otherwise, fetch the subreddit listing
		const path = `/${subreddit}.json`
		const res = await redditAPI.get(path, {params})
		const data = res.data.data
		const posts = (data.children || []).map(c => c.data)
		return { posts, after: data.after, before: data.before }
	} catch (err) {
		const message = err?.response?.statusText || err.message || 'Network error'
		throw new Error(`Failed to fetch posts: ${message}`)
	}
}