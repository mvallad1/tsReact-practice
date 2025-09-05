
import type { AdminInfoList } from "../types"
import type { FC } from "react"


type AdminInfoProps = {
  admin: AdminInfoList;
}

const AdminInfo: FC<AdminInfoProps> = ({admin}) => {
  return (
    <div>
      <h2>Admin Information</h2>
      <p>ID: {admin.id}</p>
      <p>Name: {admin.name}</p>
      <p>Email: {admin.email}</p>
      <p>Role: {admin.role}</p>
      <p>Last Login: {admin.lastLogin.toLocaleString()}</p>
    </div>
  )
}

export default AdminInfo