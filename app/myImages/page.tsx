import Image from "next/image";
import laptopImage from "@/public/images/testImage.jpg";
//read tutorial number 12_Image_Optimization.txt:
export default function MyImages() {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col">
        <h2>Local Image:</h2>
        <Image src={laptopImage} alt="Laptop" width={300} height={150} />
      </div>

      <div className="flex flex-col">
        <h2>Remote Image:</h2>
        <Image
          src="https://res.cloudinary.com/dwk9gblin/image/upload/v1783052714/Kaaba-Masjid-Nabvi_glwjpu.jpg"
          alt="Product"
          width={300}
          height={150}
        />
      </div>

      <div className="flex flex-col">
        <h3>Fill:</h3>
        <div className="relative w-[300px] h-[200px] outline outline-violet-700">
          <Image
            src={laptopImage}
            alt="Laptop"
            fill
            style={{ objectFit: "cover" }} //optional, but good practice and seniors use it
          />
          {/* 
              - fill makes the image fill its parent container.
              - The parent must have positioning such as relative.
              - objectFit: "cover" fills the container and crops the image if necessary.
              - objectFit: "contain" displays the entire image without cropping. 
          */}
        </div>
      </div>
    </div>
  );
}
