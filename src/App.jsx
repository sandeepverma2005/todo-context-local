import { TodoProvider } from './contexts'
import { useState,useEffect } from 'react'
import './App.css'
import { TodoForm, TodoItem } from './components'

function App() {
  const [todos,setTodos]= useState([])
  const addTodo =(todo)=>{
    setTodos((prev)=>[{id:Date.now(), ...todo},...prev])
  }
  const updateTodo= (id,todo)=>{
    setTodos((prev)=>prev.map((prevTodo)=>(prevTodo.id===id? todo: prevTodo))) //settodos((k)=> ())  k me past ka sara store sare ke sare a to z 

/*
    prev.map((eachVal)=>{
      if(eachVal.id===id){
        todo
      }else{

      }
    }) */
  }
  const deleteTodo = (id)=>{
    setTodos((prev)=>prev.filter((todo)=>todo.id!==id))
}
//set todoes array har prev state ka access to chahiye hi chahiye

//{...prevTodo,completed :!prevTodo.completed} bhi sahi taika sari values yaha le kar yahi change,,ab kaun function me jaye waha hahge kare
const toggleComplete=(id)=>{
  setTodos((prev)=>prev.map((prevTodo)=>prevTodo.id===id? {...prevTodo,completed :!prevTodo.completed}:prevTodo))
}
//purane bhoot ko gad ke rakhata hai ye local stroge se lata hai,,useeffect
/// eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(()=>{
    //react me directly local storage access kar sakate hain
    //website se getitem("lastname")  aur setitem("lastname","sandeep") ke bare me padho,pahale get phir set but ek problem inme value string formate me store hoti hai to use karte time use json  formate me akrana padata hai
      
    const todos= JSON.parse(localStorage.getItem("todos")) //jason.parse value jawscript me dega ,,parse  //jason matlab kewal {} nhi array bhi ho sakata hai

      if(todos && todos.length>0){
            setTodos(todos)
      }
   },[])   

   
 
  

 
   useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos))
   },[todos])

    
  return (

    //doubt ye sabhi todo,addtodo,deletetodo.. sare properties aur functions  todocontex.js se yaha aya ya yaha se waha gya hai?
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleComplete}}>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        { // key----React ko batata hai ki ye wala div kaunsa hai list me--
                        //sab todos me hai magar dikhna bhi to padega
                          todos.map((todo)=> (
                            <div key={todo.id} className='w-full'>
                                <TodoItem todo={todo}/>
                            </div>
                          ))
                        }
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App
