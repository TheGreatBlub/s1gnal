import PostCard from "./PostCard"
import mockPosts from "../data/mockPosts.js"

function PostFeed() {
    return (
            <main>
                <h2>Incoming Transmissions</h2>
                {mockPosts.map(post => (
                    <PostCard 
                      key={post.id}
                      title={post.title}
                      author={post.author}
                      subreddit={post.subreddit}
                      score={post.score}
                      commentCount={post.commentCount}
                    />
                ))}
            </main>
    )
}

export default PostFeed