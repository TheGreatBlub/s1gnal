function PostCard({ title, subreddit, author, score, commentCount }) {
 return (
        <article>
            <h3>{title}</h3>
            <p>{subreddit}</p>
            <p>{author}</p>
            <p>{score}</p>
            <p>{commentCount}</p>
        </article>
 )
}

export default PostCard