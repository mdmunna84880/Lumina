import Link from "next/link";
import PhotoCard from "@/components/PhotoCard";
import { getPhotos } from "@/lib/photos";

export default function PhotosPage() {
  const photos = getPhotos();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Photo Feed</h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {photos.map((photo) => (
          <Link key={photo.id} href={`/photos/${photo.id}`}>
            <PhotoCard photo={photo} />
          </Link>
        ))}
      </div>
    </div>
  );
}
