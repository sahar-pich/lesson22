import { useEffect, useState } from 'react';

type CommentProp = {
    postId: number
}

type Comment = {
    id: number;
    name: string,
    email: string,
    body: string
}

const Comments = ({ postId }: CommentProp) => {
    const [comments, setComments] = useState<Comment[]>([])
    const [show, setShow] = useState(false);

    const fetchComments = async () => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
            const data = await response.json();
            setComments(data);
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchComments()
    }, [])


    return (
        <>
            <h4 id="comments">Comments</h4>
            <button onClick={() => setShow(!show)}>Show/Hide</button>
            {show && comments.map(comment =>
                <div key={comment.id} className="comment">
                    <p>{comment.name} | {comment.email}</p>
                    <p>{comment.body}</p>
                </div>
            )}
        </>
    )
}

export default Comments;