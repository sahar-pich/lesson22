import { useState } from 'react';

const Number = () => {
    const [string, setString] = useState('')
    const [result, setResults] = useState('')

    const castNumber = (str: string) => {
        try {
            if (str.length <= 0) {
                throw new Error('Field is empty')
            }
            const num = parseInt(str);
            if (isNaN(num) || String(num) !== str.trim()) {
                throw new Error(`Can't cast string ${str} to number`)
            }
            setResults(`Number ${num} was parsed succefuly`)
        }
        catch (err) {
            setResults(String(err))
            console.log(err)
        }
    }

    return (
        <>
            <label htmlFor="num"><h2>Number-Parser</h2></label>
            <input id="num" type='text' onChange={(event) => setString(event.target.value)} value={string} />
            <button onClick={() => castNumber(string)}>PARSE!</button>
            <p>{result}</p>
        </>
    )
}

export default Number;