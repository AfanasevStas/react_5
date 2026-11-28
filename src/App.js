import { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter.js'
import Human from './components/Human.js'
import Modal from './components/Modal.js'
import Item from './components/Item.js'
import Task from './components/Task.js'
import Form from './components/Form.js'

function App() 
{
    let [tasks,setTasks] = useState
    (
        [
            {text:"Полить цветы",   done:false},
            {text:"Покормить кота", done:false},
            {text:"Помыть посуду",  done:false}
        ]
    )
    let addTask = text =>
    {
        let newTask = [...tasks,{ text:text, done:false }];
        setTasks(newTask);
    }
    let DONE = index =>
    {
        let alltasks = [...tasks];
        alltasks[index].done = !alltasks[index].done;
        setTasks(alltasks);
    }
    let deleteTask = index =>
    {
        let alltasks = [...tasks];
        alltasks.splice(index,1);
        setTasks(alltasks);
    }
  return (
      <div className="App">
          {
              tasks.map
              (
                  (task,index) =>
                  (
                      <Task key={index}
                            task={task}
                            index={index}
                            DONE={DONE}
                            deleteTask={deleteTask}
                      />
                  )
              )
          }
          <Form addTask={ addTask } />
          <hr/>
        <Item />
        <Modal />
        <Human />
        <Counter />
    </div>
  );
}

export default App;
