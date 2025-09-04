import React from 'react'

export const TodoList = ({ list, setList }) => {
  console.log(list)

  function deleteHandler(index) {
    console.log(index)

    const newList = list.filter((_,i) => i !== index)
    setList(newList)
  }

  return (
    <ol className="todos">
      {list.map((el, index) => {
        console.log(el)

        return (
          <li key={index}>
            {el.name} <button onClick={() => deleteHandler(index)}>delete</button>
          </li>
        )
      })}
    </ol>
  )
}