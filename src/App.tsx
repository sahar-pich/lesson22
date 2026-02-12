import './App.css'
import Users from './components/Users.tsx'
import Posts from './components/Posts.tsx'
import Print from './components/Print.tsx'
import Count from './components/Count.tsx'
import Number from './components/Number.tsx'
import Fetch from './components/Fetch.tsx'

function App() {

  return (
    <>
      <Print />
      <Count />
      <Number />
      <Fetch />
      <Users />
      <Posts />
    </>
  )
}

export default App
