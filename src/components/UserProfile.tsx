import { useState } from "react"

interface UserProfileState {
    name: string;
    age: number;
    email: string;
}


const UserProfile = () => {

  const [user, setUser] = useState <UserProfileState>({
    name: '',
    age: 0,
    email: ''
  });

  const changeName = (e: string) => {
    setUser({
        ...user,
        name: e,
    });
  }

  return (
    <div>
        <h2>User Profile</h2>
        <p>Name: {user.name}</p>

        <input type="text" placeholder="Name" value={user.name} onChange={e => changeName(e.target.value)}/>
    </div>
  )
}

export default UserProfile