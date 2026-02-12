import { useState, useEffect } from 'react';

const Count = () => {
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        console.log('count changed')
    }, [count])

    return (
        <>
            <div id="buttonDiv">
                <h2>Button Count = {count}</h2>
                <button onClick={() => setCount(count + 1)}>Increment</button>
            </div>
        </>
    )
}

export default Count;