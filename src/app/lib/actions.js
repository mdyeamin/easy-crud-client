// delete user

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// add user
export const addUser = async (formData) => {
  "use server";
  const newUser = Object.fromEntries(formData.entries());
  console.log("new user data", newUser);
  const res = await fetch("http://localhost:5000/users", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(newUser),
  });

  const data = await res.json();
  console.log("data after post", data);

  // T0D0: validate path
  if (data.insertedId) {
    revalidatePath("/users");
  }
  return data;
};
// Update user
export const updateUser = async (userId, formData) => {
  "use server";
  const updatedUser = Object.fromEntries(formData.entries());
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(updatedUser),
  });
  const data = await res.json();
  console.log("after edit user", data);

  /// T0D0 revalidate path
  if (data.modifiedCount > 0) {
    revalidatePath("/users");
    redirect("/users/");
  }
  return data;
};

// delete user
export const deleteUser = async (userId) => {
  "use server";
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "DELETE",
  });

  const data = await res.json();

  console.log("after delete user", data);
  //  Revalidate cache \\
  if (data.deletedCount > 0) {
    revalidatePath("/users");
  }

  return data;
};
