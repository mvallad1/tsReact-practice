import type { Info } from '../types.ts';
import type { FC } from 'react';


type UserInfoProp = {
  user: Info;
}

const UserInfo: FC<UserInfoProp> = ({user}) => {
  return (
    <div>
      <h2>User Infomation</h2>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

export default UserInfo