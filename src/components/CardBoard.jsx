import TaskCard from "./TaskCard.jsx";
import "./CardBoard.css"

const CardBoard = ({form, handleDelete}) => {
  return (
    <section className="section">
        {/* map() works with arrays only and accepts 2 arguments. 
            A key is needed when mapping. Without it the page won't crash but an error in the console is displayed.
            The key is burnt as soon as it is mapped. To delete a <TaskCard/> an index is needed hence it is passed as prop*/}
        {form.tasks.map(({title,text,status}, index) => (
          <TaskCard 
            key={index} 
            title={title} 
            text={text} 
            status={status}
            handleDelete={handleDelete}
            index={index} />
        ))}
      </section>
  )
}

export default CardBoard