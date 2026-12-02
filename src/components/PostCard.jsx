function PostCard(props) {
 return (
    <>
        <article>
            <h3>{props.title}</h3>
            <p>{props.subreddit}</p>
            <p>{props.author}</p>
            <p>{props.score}</p>
            <p>{props.commentCount}</p>
        </article>
    </>
 )
}

export default PostCard