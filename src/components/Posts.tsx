import { useEffect, useState } from 'react'
import Comments from './Comments'

type Post = {
    id: number,
    title: string,
    body: string
}

const Posts = () => {
    const [posts, setPosts] = useState<Post[]>([])

    const fetchPosts = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await response.json();
            setPosts(data);
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    return (
        <>
            <h2>Posts API</h2>
            <div id="posts">
                {posts.map(post =>
                    <div key={post.id} className="post">
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <Comments postId={post.id} />
                    </div>
                )}
            </div>
        </>
    )
}

export default Posts;