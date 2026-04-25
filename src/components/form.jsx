import Input from "./Input";
import '../index.css';

function Form(props) {
  return (
    <>
    <div className= "Form">
        <h1>Login Form</h1>
        <form action="submit">
        <Input type="text" id="name" name="name" label="Name" required />
        <Input type="password" id="password" name="password" label="Password"  required />
        <button type="submit">Submit</button>
        </form>
    
    </div>
    </>
  )
}

export default Form;