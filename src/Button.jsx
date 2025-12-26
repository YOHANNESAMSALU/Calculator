function Button(props) {
 

    return (
        <button onClick={props.onClick} className={props.className?props.className: "button"}>{props.value}</button>
    );
}

export default Button;
