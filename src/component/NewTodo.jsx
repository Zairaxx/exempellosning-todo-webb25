import { useState } from "react";

const NewTodo = ({addTodo}) => {

    const [title,setTitle] = useState("");
    const [desc,setDesc] = useState("");

    return <>
        <input type="text" placeholder='Titel' onChange={(e) => {setTitle(e.target.value)}}/>
        <input type="text" placeholder='Beskrivning'  onChange={(e) => {setDesc(e.target.value)}}/>
        <button onClick={() => {addTodo(title,desc)}}>Lägg till</button>
     </>
}

export default NewTodo