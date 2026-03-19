import React, { useEffect } from 'react'
import { useForm } from "react-hook-form";


const UserForm = ({ setToggle, setArray, editingIndex, array, setEditingIndex }) => {
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  // Pre-fill form when editing
  useEffect(() => {
    if (editingIndex !== null) {
      const user = array[editingIndex];
      setValue("user_url", user.user_url);
      setValue("name", user.name);
      setValue("caption", user.caption);
      setValue("image_url", user.image_url);
    }
  }, [editingIndex]);

  const submitHandler = (data) => {
    if (editingIndex !== null) {
      setArray(prev => prev.map((item, idx) => idx === editingIndex ? data : item));
      setEditingIndex(null);
    } else {
      setArray(prev => [...prev, data]);
    }
    reset();
    setToggle(false);
  };

  return (
    <div className='max-w-xl mx-auto p-6'>
        <form onSubmit={handleSubmit(submitHandler)} className="bg-white p-6 rounded-lg shadow-xl mb-6">
            <h2 className="text-xl font-bold mb-4 text-center">
              {editingIndex !== null ? "Update User" : "Add User"}
            </h2>
            <div className="flex flex-col space-y-4">
                <input
                  {...register("user_url", { required: "User url is required" })}
                  type="text"
                  placeholder="User URL"
                  className="p-2 border rounded"
                />
                {errors.user_url && (
                  <p className="text-red-500">{errors.user_url.message}</p>
                )}

                <input
                  {...register("name", { required: "Name is required" })}
                  type="text"
                  placeholder="Name"
                  className="p-2 border rounded"
                />
                {errors.name && (
                  <p className="text-red-500">{errors.name.message}</p>
                )}

                <input
                  {...register("caption", { required: "Caption is required" })}
                  type="text"
                  placeholder="Caption"
                  className="p-2 border rounded"
                />
                {errors.caption && (
                  <p className="text-red-500">{errors.caption.message}</p>
                )}

                <input
                  {...register("image_url", { required: "Image url is required" })}
                  type="text"
                  placeholder="Image URL"
                  className="p-2 border rounded"
                />
                {errors.image_url && (
                  <p className="text-red-500">{errors.image_url.message}</p>
                )}
            </div>

            <button className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded w-full"> Add User </button>
        </form>
      
    </div>
  )
}

export default UserForm

