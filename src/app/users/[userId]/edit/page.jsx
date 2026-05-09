
import { updateUser } from "@/app/lib/actions";
import { getUserById } from "@/app/lib/data";
import { Button, Input, Label, Modal, TextField } from "@heroui/react";
import React from "react";

const Edit = async ({ params }) => {
  const { userId } = await params;
  const { name, email, role } = await getUserById(userId);

  const updatedUserWrapper = async(formData) => {
    'use server'
    return updateUser(userId, formData);
  };

  return (
    <div className="w-1/2 mx-auto">
      <h2 className="text-xl">Edit Page: {name}</h2>
      <form action={updatedUserWrapper} className="flex flex-col gap-4">
        <TextField
          className="w-full"
          defaultValue={name}
          name="name"
          type="text"
        >
          <Label>Name</Label>
          <Input placeholder="Enter your name" />
        </TextField>
        <TextField
          className="w-full"
          defaultValue={email}
          name="email"
          type="email"
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
        </TextField>
        <TextField
          className="w-full"
          defaultValue={role}
          name="role"
          type="text"
        >
          <Label>Role</Label>
          <Input placeholder="Role" />
        </TextField>
        <Modal.Footer>
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" slot="close">
            Update User
          </Button>
        </Modal.Footer>
      </form>
    </div>
  );
};

export default Edit;
