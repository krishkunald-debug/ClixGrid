import { useState } from "react";

import {
  addDoc,
  collection,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import {
  db,
  storage,
} from "../firebase";

export default function UploadModal() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [creator, setCreator] = useState("");
  const [description, setDescription] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
const [imageFile, setImageFile] =
  useState(null);

const [productFile, setProductFile] =
  useState(null);
    if (
      !title ||
      !category ||
      !image ||
      !description
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
let imageUrl = image;
let downloadUrl = fileUrl;

// Upload Preview Image
if (imageFile) {

  const imageRef = ref(
    storage,
    `preview-images/${Date.now()}-${imageFile.name}`
  );

  await uploadBytes(imageRef, imageFile);

  imageUrl = await getDownloadURL(imageRef);

}

// Upload Product File
if (productFile) {

  const productRef = ref(
    storage,
    `products/${Date.now()}-${productFile.name}`
  );

  await uploadBytes(productRef, productFile);

  downloadUrl = await getDownloadURL(productRef);

}
      await addDoc(collection(db, "products"), {
  title,
  category,
  description,

  image: imageUrl,

  creator: creator || "Unknown Creator",

  price: Number(price) || 0,

  fileUrl: downloadUrl,

  downloads: 0,

  rating: 0,

  createdAt: Date.now(),
});

      alert("Product Uploaded Successfully");

      setTitle("");
      setCategory("");
      setPrice("");
      setImage("");
      setCreator("");
      setDescription("");
      setFileUrl("");

    } catch (error) {
      console.log(error);
      alert("Upload Failed");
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
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="">
          Select Category
        </option>

        <option>
          Templates
        </option>

        <option>
          Logos
        </option>

        <option>
          Posters
        </option>

        <option>
          Thumbnails
        </option>

        <option>
          Banners
        </option>

        <option>
          Business Cards
        </option>

        <option>
          Social Media Kits
        </option>

        <option>
          UI Kits
        </option>

        <option>
          Courses
        </option>

        <option>
          Wallpapers
        </option>

        <option>
          Presets
        </option>

        <option>
          Other
        </option>
      </select>

      <input
        type="text"
        placeholder="Creator Name"
        value={creator}
        onChange={(e) =>
          setCreator(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Price (0 for Free)"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setImageFile(e.target.files[0])
  }
/>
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
        {loading
          ? "Uploading..."
          : "Upload Product"}
      </button>
    </div>
  );
}