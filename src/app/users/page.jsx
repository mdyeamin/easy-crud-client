import { getUsers } from "../lib/data";

import { addUser, deleteUser } from "../lib/actions";

import UsersTable from "@/components/UsersTable";
import AddUser from "@/components/AddUser";
const Users = async () => {
  const users = await getUsers();

  return (
    <div>
      <div className="flex justify-between">

      <h2 className="text-2xl">Users Page: {users.length}</h2>
      <AddUser createUserAction={addUser}/>
      </div>
      <UsersTable deleteUserAction={deleteUser} users={users} />
    </div>
  );
};

export default Users;
