import React, { useEffect, useState } from "react";
import { fetchImages } from "../api/imageApi";


const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchImages()
      .then((res) => setImages(res.data))
      .catch(() => setError("Failed to load images"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h3>Loading images...</h3>;
  if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

  return (
    <div className="gallery">
      {images.map((img) => (
        <div key={img.id} className="card">
          <img src={img.thumbnailUrl} alt={img.title} />
          <p>{img.title}</p>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
