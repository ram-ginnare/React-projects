import Header from './Header.jsx'
import './App.css'
import Products from './Product.jsx'
function App() {
  return (
    <>
    <Header />
     <h1>Redux Toolkit</h1>
     <p>Redux Toolkit is the official, opinionated, batteries-included toolset for efficient Redux development. It is designed to be the standard way to write Redux logic, and it provides good defaults for store setup out of the box, while still being flexible enough to let you customize as needed.</p>
     <p>Redux Toolkit includes utilities to simplify common use cases like store setup, creating reducers, immutable update logic, and even performing asynchronous logic. It also includes a powerful data fetching and caching tool called RTK Query.</p>
     <p>By using Redux Toolkit, you can write Redux applications more quickly and with less boilerplate code, while still following best practices and maintaining good performance.</p>
    <Products/>
    </>
  )
}

export default App
