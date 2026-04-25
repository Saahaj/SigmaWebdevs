  import './App.css'
  import Form from './components/form.jsx'
  import Button from './components/button.jsx'
  import Card from './components/card.jsx'
  import { useState } from 'react'
  import {Routes,Route,Link} from 'react-router-dom';
  import About from './components/About.jsx';
  import Home from './components/Home.jsx';
  
 

  function App() {
    // //usestate for dynamic content in card component
    // const [name, setName] = useState("John Doe");
    // const [description, setDescription] = useState("This is a simple card component.");

    // function updateCard() {
    //   setName("Aayush Dangi");
    //   setDescription("This is an updated card component.");
    // }

    // return (
    //   <>
    //   <Card title={name} description={description} />
    //   <button onClick={updateCard}>Update Card</button>
    //   <Card title="Updated Card" description="This is a card with updated content." />
    //   </>
    // )

    //Routing
    return(
      <>
      
        
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About />} />
      </Routes></>
    )
  }

  export default App
