import '../index.css';

function Button(props) {
  return (
    <button className="btn">{props.type}</button>
  )
}

export default Button;