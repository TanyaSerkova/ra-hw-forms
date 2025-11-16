import { useState } from 'react';
import SelectTask from './components/selectTask/SelectTask';
import Hex2rgb from './components/hext2rgb/Hex2rgb';
import Steps from './components/steps/Steps';

function App() {
  let [ curTask, setCurTask ] = useState('HEX2RGB');
  const tasks = [
    { taskName: 'Конвертер цветов', solving: <Hex2rgb key={'HEX2RGB'} />},
    { taskName: 'Учёт тренировок', solving: <Steps key={'STEPS'} />},
  ];

  return (
    <>
      <SelectTask tasks={tasks} setTask={(task: string) => setCurTask(curTask = task)} curTask={curTask} />      
      <div>        
        { tasks.filter(task => task.taskName === curTask).map(task => task.solving) }
      </div>
    </>
  )
}

export default App