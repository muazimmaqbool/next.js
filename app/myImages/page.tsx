import Image from "next/image";
import laptopImage from "@/public/images/testImage.jpg"
//read tutorial number 12_Image_Optimization.txt:
export default function MyImages(){
    return(
        <div>
            <h2>Local Image:</h2>
            <Image
                src={laptopImage}
                alt="Laptop"
                width={500}
                height={300}
            />
            <h2>Remote Image:</h2>
            <Image
                src="https://res.cloudinary.com/dwk9gblin/image/upload/v1783052714/Kaaba-Masjid-Nabvi_glwjpu.jpg"
                alt="Product"
                width={500}
                height={300}
            />
        </div>
    )
}