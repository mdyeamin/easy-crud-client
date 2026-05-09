import { getUserById } from "@/app/lib/data";



const UserDetails = async({params}) => {
    const {userId} = await params
    console.log(userId);
    
  const user = await(getUserById(userId));
  console.log(user);
  
  return (
    <div>
      <h2 className="text-2xl">User Details {userId}</h2>
      <h4 className="text-xl">name: {user.name}</h4>
    </div>
  );
};

export default UserDetails;
