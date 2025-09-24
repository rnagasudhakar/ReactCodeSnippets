import "./App.css";
import { useEffect, useState } from "react";

// ALways use %
// To force re render get the key
// position absolute me always use transform

function App() {
  const imageCount = 5;
  const [imageContainer, setImageContainer] = useState([]);
  const [imageIndex, setImageIndex] = useState(0);

  async function getImageUrl() {
    const imageValue = await fetch(
      "https://source.unsplash.com/random/200x300"
    );
    const imageUrl = imageValue.url;
    return imageUrl;
  }

  useEffect(() => {
    const imageUrls = [];
    async function fetchImages() {
      for (let i = 0; i < imageCount; i++) {
        const imageUrl = await getImageUrl();
        imageUrls.push(imageUrl);
      }
      setImageContainer(imageUrls);
    }
    fetchImages();
  }, []);

  const updateIndex = (position) => {
    if (position === "left") {
      const val = (imageIndex + imageCount - 1) % imageCount;
      setImageIndex(val);
    } else {
      const val = (imageIndex + 1) % imageCount;
      setImageIndex(val);
    }
  };

  return (
    <div className={"Container"}>
      <div className="ImageContainer" key={imageContainer[imageIndex]}>
        <img
          src={imageContainer[imageIndex]}
          alt="nature"
          style={{ width: "400px", aspectRatio: 1, marginTop: "200px" }}
        ></img>
        <div
          className="LeftButton"
          onClick={() => {
            updateIndex("left");
          }}
        >
          &#8250;
        </div>
      </div>
    </div>
  );
}

export default App;
