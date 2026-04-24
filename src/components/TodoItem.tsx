import classes from './TodoItem.module.css';

const TodoItem: React.FC<{text: string; handleRemove: () => void}> = (props) => {
    
    return (
        <li className={classes.item} onClick={props.handleRemove}>
            {props.text}
        </li>
    )
}

export default TodoItem;