// get all users
export const getUsers = async () => {
  const res = await fetch("http://localhost:5000/users");
  return await res.json();
};
// get user by id
export const getUserById = async (userId) => {
  const res = await fetch(`http://localhost:5000/users/${userId}`);
  return await res.json();
};
