import Image from "next/image";
import { Photo } from "@/types/photo";

interface PhotoCardProps {
  photo: Photo;
  className?: string;
}

export default function PhotoCard({ photo, className }: PhotoCardProps) {
  return (
    <div className={`cursor-pointer overflow-hidden rounded-lg ${className || ""}`}>
      <div className="relative w-full h-48">
        <Image
          src={photo.url}
          alt={photo.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 300px"
        />
      </div>
      <div className="p-2">
        <h3 className="text-sm font-medium">{photo.title}</h3>
      </div>
    </div>
  );
}
