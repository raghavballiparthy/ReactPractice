import React from 'react';
import './App.css';
import Wish from './Wish';
import Logcheck from './Logcheck';
import ArrayHanlder from './ArrayHandler';
import Counter from './Counter';
import TextInput from './TextInput';
import ToggleText from './ToggleText';
import Boxstyle from './Boxstyle';
import Parent  from './Pcmsgs';
import JokeFetcher from './Apicall';

const tasks = ["Three Easy Steps To Master Any Skill are: ", "Learn", "Practice","Build"];

function App() {
  return (
    <div>
      <h2>Welcome to ReactJS Basic Tasks!!</h2>
      <Wish name={"Raghava"} />
      <Logcheck isLoggedIn={true} />
      <ArrayHanlder tasks={tasks} />
      <Counter />
      <TextInput />
      <ToggleText />
      <Boxstyle />
      <Parent />
      <JokeFetcher />
    </div>
  );
}

export default App;