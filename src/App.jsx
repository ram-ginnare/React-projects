import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './components/todo/Todo'
import InfinteScroll from './components/infiniteScroll/infiniteScroll';

function App() {
  const [count, setCount] = useState(0)
  const [item, setItem] = useState(0)
  const [name, setName] = useState('Rahul!!')
  const [data, setData] = useState(null);
  const [val, setVal] = useState(3);

  const counter = () => {
    setCount(count + 1)
    setName('Ram..')
    // console.log(count);
  }
  useEffect(()=>{
      console.log('Component get updated');
      fetchUser();
      return ()=>{
        // perform the cleanup activity
        console.log('component unmounted');
      }
    },[count,item])

    const fetchUser = async() => {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${val}`);
        const userData  = await res.json();
        setData(userData);
    }
  return (
    <>
      <h1>Hello {name}</h1>
      <div className="card">
        <button onClick={counter}>
          count is {count}
        </button>
      </div>
      {/* <Todo setItem={setItem}/>
      <h2> Making API request to get the 
        dynamic data and render the data on load</h2>

        { 
            !data ? (<h2>Loading...</h2>):

            (
                <>
                    <h2>Name:{data.name}</h2>
                    <h2>Email:{data.email}</h2>
                    <h2>User Name:{data.username}</h2>
                </>
            )
        } */}
    <InfinteScroll />
    </>
  )
}

export default App
