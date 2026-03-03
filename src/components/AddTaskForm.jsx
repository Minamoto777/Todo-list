import Field from "./field"
import Button from "./button"

const AddTaskForm = (props) => {

  const {
    addTask,
    newTaskTitle,
    setNewTaskTitle,
    newTaskInputRef
  } = props;

  const onSubmit = (event) => { 
    event.preventDefault()
    addTask()
  }

    return(
      <form className="todo__form" onSubmit={onSubmit}>
        <Field 
        className = "todo__form"
        label="New tasl title"
        id="new-task"
        value = {newTaskTitle}
        onInput = {(event)=> setNewTaskTitle(event.target.value)}
        ref={newTaskInputRef} />
        <Button type="sumbit"> Add</Button>
      </form>
)
}

export default AddTaskForm