import type { FC } from "react";

type UserShape = {
    name: string; 
    age: number; 
    isStudent: boolean;
}

/*
import type { ReactNode } from "react"


interface UserShape {
    children: ReactNode;
}*/

const User: FC<UserShape> = ({name, age, isStudent}) => {
  return (
    <div>
        <h1>{name}</h1>
        <h1>{age}</h1>
        <h1>{isStudent}</h1>
    </div>
  )
}

export default User