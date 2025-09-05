//import AdminInfo from "./components/AdminInfo"
//import Counter from "./components/Counter.tsx";
//import EventHandling from "./components/EventHandling.tsx";
//import Form from "./components/Form.tsx";
//import Todo from "./components/Todo.tsx";
//import UserProfile from "./components/UserProfile.tsx";
//import ReducerCounter from "./components/ReducerCounter.tsx";
//import Counter from "./context/Counter.tsx";
//import UserInfo from "./components/UserInfo"
//import type { Info, AdminInfoList } from './types.ts';

import MyComponent from "./components/MyComponent"
import Counter from "./reducerExample/Counter"

const App = () => {

  /*
  const user: Info = {
    id: 1,
    name: 'Jon',
    email: 'example@gmail.com'
  }

  const admin: AdminInfoList = {
    id: 2,
    name: 'Jony',
    email: 'exampleAdmin@gmail.com',
    role: 'admin',
    lastLogin: new Date(),
  }*/

  return (
    <div>
      <Counter />
      <MyComponent />
      
    </div>
  )
}

export default App