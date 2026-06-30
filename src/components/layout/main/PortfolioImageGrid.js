"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import ImageModal from "./ImageModal";
import portfolioImages from "../../../../public/fakedata/portfolio-images.json";

// Map of portfolio IDs to their custom image folders
const portfolioImageFolders = {
  1: {
    path: "/images/products/men/sweat-shirt/",
    files: Array.from({ length: 10 }, (_, i) => `${i + 1}.webp`),
  },
  2: {
    path: "/images/products/men/jacket/",
    files: [
      "4701-1-500x500.webp",
      "5520-1-500x500.webp",
      "5615-1-500x500.webp",
      "5812-500x750-1-500x500.webp",
      "5814-Jacket-500x750-1-500x500.webp",
      "C5-51619.5123-500x500.webp",
      "C5-51622.5124-500x500.webp",
      "E-021-1-500x500.webp",
    ],
  },
  3: {
    path: "/images/products/men/sweat-jacket/",
    files: [
      "Nak-601-1-500x500.webp",
      "Nak-4001-1-500x500.webp",
      "Nak-4001-v-1-500x500.webp",
      "NAK-4235-1-500x500.webp",
      "NAK-4506-1-500x500.webp",
      "NAK-4704-1-500x500.webp",
      "NAK-4814-1-500x500.webp",
      "NAK-5405-1-500x500.webp",
    ],
  },
  4: {
    path: "/images/products/men/serafino/",
    files: [
      "14142-1-500x500.webp",
      "752711-1-500x500.webp",
      "Nak-719-1-500x500.webp",
      "Nak-802-l-1-500x500.webp",
      "Nak-817b-1-500x500.webp",
      "Nak-913-ash-1-500x500.webp",
      "Nak-913-wh-1-500x500.webp",
    ],
  },
  5: {
    path: "/images/products/men/cardigan/",
    files: [
      "161345-500x500.webp",
      "161365-1-500x500.webp",
      "C5-51638.5125-500x500.webp",
      "nak-910-4-1-500x500.webp",
    ],
  },
  6: {
    path: "/images/products/men/polo-shirt/",
    files: [
      "5714-1-500x500.webp",
      "5911-2-500x500.webp",
      "5911-Blue-Beige-2-500x500.webp",
      "5911-polo-off-white-3-500x500.webp",
      "5912-a-500x500.webp",
      "5914-deep-grey-1-1-500x500.webp",
      "5917-500x750-1-500x500.webp",
      "5918-Stripe-500x750-1-500x500.webp",
      "6080-500x750-1-500x500.webp",
      "6080-green-500x750-1-500x500.webp",
      "6080-Polo-shirt-EGRET-2-500x500.webp",
      "126900-1-500x500.webp",
      "146200-1-500x500.webp",
      "146201-1-500x500.webp",
      "146202-1-500x500.webp",
      "155550-1-500x500.webp",
      "Polo-Shirt-5914-1-500x500.webp",
    ],
  },
  7: {
    path: "/images/products/men/sweater/",
    files: [
      "161373-500x500.webp",
      "Mans-Pullover-with-Button-Placket-and-Hood-500x500.webp",
      "Mens-2in1-Sweater-V-neck-753321-500x500.webp",
      "Mens-2in1-Sweater-V-neck-758311-500x500.webp",
      "Mens-2in1-Sweater-V-necks7-500x500.webp",
      "Mens-Mock-Neck-Stripe-Pullover-161374-500x500.webp",
      "Mens-Scawl-Collar-Pullover-with-Hood-500x500.webp",
      "Mens-V-neck-Pullover-161347-500x500.webp",
    ],
  },
  8: {
    path: "/images/products/men/tshirt/",
    files: [
      "4704-w-500x500.webp",
      "4924m-500x500.webp",
      "5102-500x500.webp",
      "5324-400x500.webp",
      "5328-a-500x500.webp",
      "5328-navy-500x500.webp",
      "5351-1-400x500.webp",
      "6080-CREW-NECK-500x750-1-500x500.webp",
      "135120-500x500.webp",
      "142121-500x500.webp",
      "151137-500x500.webp",
      "Nak-717-500x500.webp",
      "Nak-915-500x500.webp",
      "Nak-932-500x500.webp",
      "patrol-tshirt-2-1-500x500.webp",
      "tshirt-5914-sg-1-500x500.webp",
    ],
  },
  9: {
    path: "/images/products/men/sleepwear/",
    files: [
      "Mens-Sleep-Wear-617-500x500.webp",
      "Mens-Sleep-Wear-819-1-1.webp",
    ],
  },
  // Women categories (IDs 10-19)
  10: {
    path: "/images/products/women/polo-shirt/",
    files: [
      "ladies-royal-polo-shirt-1-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-83722-2-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-83731-4-1-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-83760-3-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-84015-3-1-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-84015-4-500x500.webp",
      "Ladies-Short-Sleeve-Polo-Shirt-84018-3-500x500.webp",
      "Ladies-Short-Sleeve-T-Shirt-Crew-Neck-029-1-500x500.webp",
      "Ladies-Sleeve-Less-Polo-Shirt-83770-3-500x500.webp",
    ],
  },
  11: {
    path: "/images/products/women/t-shirt/",
    files: [
      "068-500x500.webp",
      "83765-500x500.webp",
      "199390-500x500.webp",
      "interlock-oversize-T-shirt-058-1-500x500.webp",
      "Ladies-Half-Sleeve-T-Shirt-Crew-Neck-025-1-500x500.webp",
      "Ladies-Long-Sleeve-T-Shirt-83889-2-500x500.webp",
      "Ladies-Long-Sleeve-T-Shirt-Crew-Neck-027-1-500x500.webp",
      "Ladies-Short-Sleeve-T-Shirt-83766-2-500x500.webp",
      "Ladies-Short-Sleeve-T-Shirt-Crew-Neck-025-5-500x500.webp",
      "Ladies-Short-Sleeve-V-Shirt-Crew-Neck-029-2-500x500.webp",
      "Long-Sleeve-Long-T-Shirt-Crew-Neck-1-500x500.webp",
      "Womens-Short-Sleeve-T-Shirt-911101-500x750-1-500x500.webp",
      "Womens-Short-Sleeve-T-Shirt-911103-2-500x500.webp",
      "Womens-Short-Sleeve-T-Shirt-911147-1-500x500.webp",
    ],
  },
  12: {
    path: "/images/products/women/serafino/",
    files: [
      "84035-500x500.webp",
      "Ladies-Short-Sleeve-Serafino-015-2-500x500.webp",
    ],
  },
  13: {
    path: "/images/products/women/tank-top/",
    files: [
      "199631-500x500.webp",
      "LADIES-028-500x500.webp",
      "Ladies-Tank-Top-017-2-1-500x500.webp",
      "Ladies-Tank-Top-Crew-Neck-1-500x500.webp",
      "Womens-Tank-Top-985832-1-500x500.webp",
    ],
  },
  14: {
    path: "/images/products/women/sweater/",
    files: [
      "002-500x500.webp",
      "003-500x500.webp",
      "0006-500x500.webp",
      "053-royal-3-500x500.webp",
      "201600-500x500.webp",
      "2025640-1-500x500.webp",
      "Ladies-Button-Cardigan-211550-1-500x500.webp",
      "Ladies-Long-Sleeve-Sweater-0092-1-500x500.webp",
      "s041-1-500x500.webp",
      "S042-1-500x500.webp",
    ],
  },
  15: {
    path: "/images/products/women/sweat-shirt/",
    files: [
      "027-1-500x500.webp",
      "059-1-500x500.webp",
      "211234-1-500x500.webp",
      "Ladies-Sweatkleid-054-500x750-1-500x500.webp",
      "Nak-Ladies-065-SweatshirtNak-Ladies-063-Sweatshort-500x500.webp",
      "S-01-1-500x500.webp",
      "S-02-1-500x500.webp",
      "S-10-S-13-500x500.webp",
      "Womens-Sweatshirt-1-1-500x500.webp",
    ],
  },
  16: {
    path: "/images/products/women/jacket/",
    files: [
      "Ladies-Pull-Boatneck-Ajour-1-500x500.webp",
      "Ladies-Teddy-Jacket-055-1-500x500.webp",
      "Navy-Melange-ss16-1-500x500.webp",
      "Womens-Jacket-with-Hoodie-201920-1-500x500.webp",
      "Womens-Jacket-with-Hoodie-201921-1-500x500.webp",
      "Womens-Jacket-with-Hoodie-201922-2-500x500.webp",
      "WS-SS16-H-1-500x500.webp",
    ],
  },
  17: {
    path: "/images/products/women/trouser/",
    files: [
      "99261-500x500.webp",
    ],
  },
  18: {
    path: "/images/products/women/cardigan/",
    files: [
      "001-500x500.webp",
      "38-500x500.webp",
      "038-v-500x500.webp",
      "040-500x500.webp",
      "Ladies-Cardigan-008-3-500x500.webp",
      "Ladies-Long-Cardigan-0013-2-500x500.webp",
    ],
  },
  19: {
    path: "/images/products/women/woven-shirt/",
    files: [
      "Juls-EF-500x500.webp",
      "Juls-EF-blue-500x500.webp",
      "JULS-EF-SZ-1.webp",
      "Ladies-Long-Sleeve-Blouse-ml001-B-1-500x500.webp",
      "Ladies-Long-Sleeve-Blouse-ml003-3-500x500.webp",
      "Ladies-Long-Sleeve-Blouse-touka-ef-3-1-500x500.webp",
      "Ladies-Long-Sleeve-Blouse-touka-ef-C-1-500x500.webp",
      "Ladies-Long-Sleeve-Blouse-Touka-EF-D-2-500x500.webp",
      "ML-003-500x500.webp",
      "Sleeve-Blouse-lucie-ef-2-500x500.webp",
      "Sleeve-Blouse-lucie-ef2-2-500x500.webp",
      "Sleeve-Long-Blouse-winnie-ef-1-1-500x500.webp",
      "Sleeve-Long-Blouse-Winnie-ef-R-1-500x500.webp",
      "Touka-EF-1.webp",
    ],
  },
  // Kids categories (IDs 20-23)
  20: {
    path: "/images/products/kid/sweat-jacket/",
    files: [
      "Kids-Long-Sleeve-Hoody-Sweat-Jacket-902.webp",
      "Kids-Long-Sleeve-Hoody-Sweat-Jacket-4007.webp",
      "Nak-601-500x500.webp",
      "Nak-602-500x500.webp",
      "Nak-903-2-500x500.webp",
      "NAK-903.webp",
    ],
  },
  21: {
    path: "/images/products/kid/t-shirt/",
    files: [
      "Nak-717-500x500.webp",
      "Nak-932-500x500.webp",
    ],
  },
  22: {
    path: "/images/products/kid/polo-shirt/",
    files: [
      "Kids-Long-Sleeve-Rugby-Polo-nak703-1.webp",
      "Kids-Long-Sleeve-Rugby-Polo-nak812.webp",
      "Kids-Long-Sleeve-Rugby-Polo-nak901-1.webp",
      "Kids-Long-Sleeve-Rugby-Polo.webp",
      "Kids-Short-Sleeve-Polo-Shirt-na-500x750-1.webp",
      "Nak-513-500x500.webp",
      "Nak-703-500x500.webp",
      "Nak-712-500x500.webp",
    ],
  },
  23: {
    path: "/images/products/kid/serafino/",
    files: [
      "Kids-Long-Sleeve-Serafino-nak802.webp",
      "Kids-Long-Sleeve-Serafino.webp",
      "Nak-512-500x500.webp",
      "Nak-719-500x500.webp",
    ],
  },
};

// Generate image objects for a given portfolio folder
const generateFolderImages = (folder) => {
  const images = [];
  // Use varied dimensions for masonry layout
  const sizes = [
    { width: 500, height: 600 },
    { width: 600, height: 500 },
    { width: 500, height: 700 },
    { width: 700, height: 500 },
    { width: 500, height: 500 },
    { width: 600, height: 600 },
    { width: 500, height: 650 },
    { width: 650, height: 500 },
    { width: 500, height: 550 },
    { width: 550, height: 600 },
  ];
  folder.files.forEach((file, index) => {
    const sizeIndex = index % sizes.length;
    images.push({
      id: index + 1,
      src: `${folder.path}${file}`,
      width: sizes[sizeIndex].width,
      height: sizes[sizeIndex].height,
    });
  });
  return images;
};

const PortfolioImageGrid = ({ portfolioId }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = useMemo(() => {
    // If a portfolio ID with a custom folder mapping exists, use those images
    if (portfolioId && portfolioImageFolders[portfolioId]) {
      return generateFolderImages(portfolioImageFolders[portfolioId]);
    }
    // Otherwise use the default portfolio images
    return portfolioImages;
  }, [portfolioId]);

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  // Split images into columns for masonry
  const columnCount = 4;
  const columns = Array.from({ length: columnCount }, () => []);
  images.forEach((image, index) => {
    columns[index % columnCount].push(image);
  });

  return (
    <section className="portfolio-image-section">
      <div className="portfolio-image-container">
        <div className="portfolio-masonry loaded">
          {columns.map((column, colIndex) => (
            <div className="portfolio-masonry-column" key={colIndex}>
              {column.map((image, imgIndex) => (
                <div
                  className="portfolio-image-card"
                  key={image.id}
                  style={{ animationDelay: `${(colIndex * 3 + imgIndex) * 0.05}s` }}
                  onClick={() => handleImageClick(image)}
                >
                  <div className="portfolio-image-wrapper">
                    <Image
                      src={image.src}
                      alt={`Portfolio ${image.id}`}
                      width={image.width}
                      height={image.height}
                      className="portfolio-image"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      loading="lazy"
                    />
                    <div className="portfolio-image-overlay">
                      <div className="portfolio-image-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <div className="portfolio-image-empty">
            <p>Loading images...</p>
          </div>
        )}
      </div>

      {selectedImage && (
        <ImageModal image={selectedImage} onClose={handleCloseModal} />
      )}
    </section>
  );
};

export default PortfolioImageGrid;
