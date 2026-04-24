import React, { useState } from "react";
import Todo from "../models/todo";

type TodosContextObj = {
    items: Todo[];
    addTodo: (text: string) => void;
    removeTodo: (id: string) => void;
};


export const TodosContext = React.createContext<TodosContextObj>({
    items: [],
    addTodo: () => {},
    removeTodo: (id: string) => {}
});

export const TodosContextProvider: React.FC = (props) => {
    const [todos, setTodos] = useState<Todo[]>([]);

  const addTodoHandler = (todoText: string) => {
    const newTodo = new Todo(todoText);

    setTodos( (prevTodo) => {
      return prevTodo.concat(newTodo);
    })
  };

  const handleRemoveTodo = (todoId: string) => {
    setTodos( (prevTodos) => {
      return prevTodos.filter(todo => todo.id !== todoId)
    })
  }
    
    const contextValue: TodosContextObj = { 
        items: todos,
        addTodo: addTodoHandler,
        removeTodo: handleRemoveTodo
     }

    return <TodosContext.Provider value={contextValue}>{props.children}</TodosContext.Provider>
}

export default TodosContextProvider;