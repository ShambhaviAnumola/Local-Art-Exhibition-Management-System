import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

function ArtworkForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    if (data.price <= 0) {
      alert("Price must be greater than 0");
      return;
    }
    await axios.post("http://localhost:5000/api/artworks", data);
    alert("Artwork added successfully!");
    reset();
  };

  return (
    <div className="container mt-4">
      <h3>Add Artwork</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Title" className="form-control mb-2"
          {...register("title", { required: true })} />
        {errors.title && <p className="text-danger">Title is required</p>}

        <input placeholder="Artist" className="form-control mb-2"
          {...register("artist", { required: true })} />

        <input placeholder="Category" className="form-control mb-2"
          {...register("category", { required: true })} />

        <input type="number" placeholder="Price" className="form-control mb-2"
          {...register("price", { required: true, min: 1 })} />
        {errors.price && <p className="text-danger">Enter valid price</p>}

        <button className="btn btn-primary">Add</button>
      </form>
    </div>
  );
}

export default ArtworkForm;
