import "./TaskCard.css";
import Bin from "../images_icons/trash.svg"

const TaskCard = ({title, text, status, handleDelete, index}) => {
  return (
    <div className="taskcard-div">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="last-row">
          <p className={`status-tag-${status}`}>{status}</p>
          <img src={Bin} alt="delete-icon" className="delete-icon" onClick={()=>handleDelete(index)}/>
        </div>
    </div>
  )
}

export default TaskCard