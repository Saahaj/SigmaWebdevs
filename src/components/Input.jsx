import '../index.css';

function Input(props){
    return(
        <div className="Input">
            <label htmlFor={props.id}>{props.label}</label>
            <input
                type={props.type}
                id={props.id}
                name={props.name}
                defaultValue={props.defaultValue}
                required={props.required}
            />
        </div>
    )
}

export default Input;