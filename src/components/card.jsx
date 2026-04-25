import Button from "./button";

function Card(props) {
  return (
    <div className="card">
      <h1>{props.title}</h1>
      <p>{props.description}</p>
      <Button type="View" />
    </div>
  )
}

export default Card;