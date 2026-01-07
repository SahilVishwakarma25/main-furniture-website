import React, { useState } from "react";
import axios from "axios";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";  // Shadcn
import { Button } from "@/components/ui/button";

export default function AddProductSheet({ onProductAdded }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      // 1️⃣ Upload image to cloudinary
      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("upload_preset", "ml_default"); 
      formData.append("folder", "gallery"); // change

      const cloudRes = await axios.post(
        `https://api.cloudinary.com/v1_1/ddopwx4ea/image/upload`,
        formData
      );

      const imgUrl = cloudRes.data.secure_url;

      // 2️⃣ Create product object
      const newProduct = {
        name,
        price,
        description,
        image: imgUrl,
      };

      // 3️⃣ Pass product to AdminDashboard
      onProductAdded(newProduct);

      // Reset form
      setOpen(false);
      setName("");
      setPrice("");
      setDescription("");
      setImageFile(null);

    } catch (err) {
      alert("Failed to upload!");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="bg-teal-600 hover:bg-teal-700">+ Add Product</Button>
      </SheetTrigger>

      <SheetContent side="right" className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          className="input"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <input
          type="file"
          className="input"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        <Button
          className="w-full bg-green-600"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Add Product"}
        </Button>
      </SheetContent>
    </Sheet>
  );
}
