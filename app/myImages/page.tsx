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
        </div>
    )
}