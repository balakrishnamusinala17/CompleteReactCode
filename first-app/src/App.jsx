import About from "./componets/About";
import Aboutclass from "./componets/Aboutclass";
import Contact from "./componets/Contact";
import Homeclass from "./componets/Homeclass";
import Home from "./componets/Home";
// Functional Component
function App() {
  return(
    <>
      <h1>Hello Thank You Welcome to React</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus nemo, reprehenderit quae dolore vero rerum delectus ut autem mollitia eveniet cum, aliquam, reiciendis maiores tenetur! Dolore deserunt possimus dignissimos incidunt.</p>
      <Home />
      <About />
      <Contact />
      <Homeclass />
      <Aboutclass />
      <h3>- Thank You</h3>
    </>
  )
}

export default App;