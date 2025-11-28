import React from 'react';

const PostCard = ({ post }) => {
	const date = new Date(post.created_utc * 1000);
	console.log(date);
	const formatted = date.toLocaleString();

	return (
		<article className="p-4 border rounded-md bg-white shadow-sm">
			<header className="flex items-center gap-3 mb-2">
				<div className="text-sm font-semibold">{post.subreddit_name_prefixed}</div>
				<div className="text-xs text-gray-500">{post.author}</div>
			</header>
			<h3 className="font-medium text-lg mb-2">{post.title}</h3>

			{ post.selftext ? <p className="text-sm text-gray-700 mb-2 line-camp-3">{post.selftext}</p> : null }
			

			<footer>{post.ups} upvotes / {formatted}</footer>
		</article>
	)
}

export default PostCard;