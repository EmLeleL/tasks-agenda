import "./Button.css"

const Button = ({label, active, onClick}) => {
  return (
    // button type by default is submit --> changing to button stops the page from refreshing
    <button className={active?`button-${label}`: "button"} type="button" onClick={onClick}>{label}</button>
  )
}

export default Button