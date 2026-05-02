
type propsButton = {
    className: string,
    onClick: ()=> void,
    children: React.ReactNode
}

const Button = (props: propsButton)=>{
    return(
        <button onClick={props.onClick} className={props.className}>{props.children}</button>
    )
}

export default Button