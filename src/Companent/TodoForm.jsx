import React, { useState } from 'react'



export const TodoForm = ({ list, setList }) => {
  const [name, setName] = useState('')
  const [surname,setSurName] =useState('')


  const nameHandle = (e) => {
    setName(e.target.value)
  }


  function btnHandle() {
    if(name===''){
      return
    }


    setList([...list, { name }])
    setName("")
  }



function surnameHandle (e) {
  setSurName(e.target.value)
}



  return (
    <div className="todo">
      <h1>Todo List</h1>
      <input type="text"placeholder='name' value={name} onChange={nameHandle} />
      <input type="text" placeholder='surname'value={surname} onChange={surnameHandle}/>
      <button onClick={btnHandle}>create list</button>
    </div>
  )
}