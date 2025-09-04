import React, { useState } from 'react';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';

export const Todo = () => {
  const [list, setList]=useState([])
  
  return (
    <div>

      <TodoForm list={list} setList={setList}/>
      <TodoList list={list} setList={setList}/>
    </div>
  );
};