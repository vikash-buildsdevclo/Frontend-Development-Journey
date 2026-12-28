// // const h1 = <h1>hello guys</h1>
// const app = ()=>{
//   // return <><div>return <h1>Hello from app</h1></></div></>
//   // return <><h1>Hello from app</h1></>
// } 
// export default app
// const App = () => {
//   return (
//     <div>App</div>
//   )
// }

// export default App

import Footer from './components/Footer'
import Nav from './components/Nav'

const App = () => {
  return (
    <div>
      <Nav />
      <Footer />
      {/* <h1>Hello guys, I am Vikash</h1>
      <h2>I am full stack developer</h2> */}
    </div>
  )
}

export default App