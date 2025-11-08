
import { useState } from 'react';
import './App.css'
import ChildOne from './components/ChildOne';
import ChildTwo from './components/ChildTwo';
import ReRender from './components/ReRender';
import useRemove from './hooks/useRemove';


function App() {
  const word = "nandu";

  const removed = useRemove(word);
  console.log(removed)
  function handleClick(e){
    console.log(e)
    console.log(e.nativeEvent)
  }

  const [isLoggedIn,setIsLoggedIn] = useState(false)
  return (
    <>
    {isLoggedIn ? <h1>hii</h1>:<h1>byy</h1>}
    <button onClick={() =>{isLoggedIn ? setIsLoggedIn(false): setIsLoggedIn(true)}}>clik</button>
    </>
  )
}

export default App
