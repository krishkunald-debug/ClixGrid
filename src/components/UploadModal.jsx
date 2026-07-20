import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

export default function UploadModal({
  user,
  onUpload,
}) {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [creator, setCreator] = useState("");
  const [description, setDescription] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [productFile, setProductFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {

if (onUpload) {
  await onUpload();
}

alert("Product Uploaded Successfully!");
    e.preventDefault();

    if (!title || !category || !description || !imageFile) {
      alert("Please fill all required fields.");
      return;
    }

    try {

      setLoading(true);

      // Upload Preview Image
      let imageUrl = "";

      if (imageFile) {
        imageUrl = await uploadToCloudinary(imageFile);
      }

      // Upload Product File
      let downloadUrl = "";

      if (productFile) {
        downloadUrl = await uploadToCloudinary(productFile);
      }

      // Save to Firestore
      await addDoc(collection(db, "products"), {

        title,
        category,
        description,

        image: imageUrl,

        creator:
          creator ||
          user?.displayName ||
          "Unknown Creator",

        creatorId:
          user?.uid || "",

        price:
          Number(price) || 0,

        fileUrl:
          downloadUrl,

        downloads: 0,

        rating: 5,

        createdAt: Date.now(),

      });

      alert("Product Uploaded Successfully!");

      setTitle("");
      setCategory("");
      setPrice("");
      setCreator("");
      setDescription("");

      setImageFile(null);
      setProductFile(null);

    } catch (error) {

      console.error(error);
      alert("Upload Failed.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="upload-modal">

      <h2>Upload Product</h2>

      <input
        type="text"
        placeholder="Product Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >

        <option value="">Select Category</option>
        <option>Templates</option>
        <option>Logos</option>
        <option>Posters</option>
        <option>Thumbnails</option>
        <option>Banners</option>
        <option>Business Cards</option>
        <option>Social Media Kits</option>
        <option>UI Kits</option>
        <option>Courses</option>
        <option>Wallpapers</option>
        <option>Presets</option>
        <option>Other</option>

      </select>

      <input
        type="text"
        placeholder="Creator Name"
        value={creator}
        onChange={(e) => setCreator(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price (0 for Free)"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <label>Preview Image</label>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setImageFile(e.target.files[0])
        }
      />

      <label>Product File</label>

      <input
        type="file"
        onChange={(e) =>
          setProductFile(e.target.files[0])
        }
      />

      <textarea
        placeholder="Product Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <button
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Product"}
      </button>

    </div>

  );

}

// ===============================
// Cloudinary Upload Function
// ===============================

const uploadToCloudinary = async (file) => {

  const data = new FormData();

  data.append("file", file);
  data.append("upload_preset", "clixgrid");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dv67jesda/auto/upload",
    {
      method: "POST",
      body: data,
    }
  );

  const result = await res.json();

  if (!result.secure_url) {
    console.error(result);
    throw new Error("Cloudinary Upload Failed");
  }

  return result.secure_url;

};