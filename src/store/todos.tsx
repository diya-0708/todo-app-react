import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";

export type TodosProviderProps ={
    children : ReactNode
}

export type Todo ={
    id:string;
    task:string;
    completed:boolean;
    createdAt:Date;
}

export type TodosContext = {
    todos:Todo[];
    handleAddToDo:(task:string) => void;
    toggleTodoAsCompleted: (id:string) => void;
    handleDeleteTodo: (id:string) => void;
};

export const todosContext = createContext<TodosContext | null >(null)

export const TodosProvider = ({children}:TodosProviderProps) => {

    const[todos, setTodos] = useState<Todo[]>(()=>{
        try{
            const newTodos = localStorage.getItem('todos') || '[]';
            return JSON.parse(newTodos) as Todo[]
        } catch (error) {
            return []
        }
})



    const handleAddToDo = (task:string) =>{  
        setTodos((prev) => {
           const newTodos:Todo[] = [
            {
                id:Math.random().toString(),
                task:task,
                completed:false,
                createdAt:new Date()
            },
            ...prev
        ]
         
        localStorage.setItem("todos", JSON.stringify(newTodos))
           return newTodos
        })
    }

    // mark completed

    // ✅ Added missing function
    const toggleTodoAsCompleted = (id:string) =>{
        setTodos((prev) =>{
         const newTodos= prev.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          );
              localStorage.setItem("todos", JSON.stringify(newTodos));
               return newTodos;
         });
        }

    // ✅ Added missing function
    const handleDeleteTodo = (id:string) =>{
        setTodos((prev) => {
           const newTodos= prev.filter((todo) => todo.id !==id);
                localStorage.setItem("todos", JSON.stringify(newTodos));
                return newTodos;
    });
    }

    return (
      <todosContext.Provider value={{todos,handleAddToDo,toggleTodoAsCompleted,handleDeleteTodo}}>
        {children}
      </todosContext.Provider>
    );
}

// consumer

export const useTodos =() =>{
    const todosConsumer = useContext(todosContext);
    if(!todosConsumer){
        throw new Error("useTodos used outside of provider");
    }
    return todosConsumer
}
