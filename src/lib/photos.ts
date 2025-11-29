import { Photo } from "@/types/photo";

const photos: Photo[] = [
  {
    id: "b9c0e2e4-4d25-4db8-9f36-1dbd1aa912af",
    title: "Sunset Beach",
    url: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
    description: "A calm sunset at the beach."
  },
  {
    id: "2d7b6f89-8c21-46e3-91df-0fb6c4755ea4",
    title: "Mountain Peak",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    description: "Snow-covered mountain peak under clear sky."
  },
  {
    id: "7fddfc9d-5df4-4dc8-b1bf-ece7d4695a02",
    title: "City Nights",
    url: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
    description: "Night view of a modern city full of lights."
  },
  {
    id: "5af4d0ea-73ef-4352-8bb3-d4591306f92d",
    title: "Forest Trail",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    description: "A peaceful forest hiking trail."
  },
  {
    id: "f2e8fbb9-1eea-40a5-867b-f329c2c3bf2f",
    title: "Ocean Waves",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    description: "Blue waves crashing gently on rocks."
  },

  {
    id: "6c4a3e4f-4e2d-4d93-975f-28b62f2e3d4e",
    title: "Golden Desert",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy",
    description: "Dunes glowing under warm sunlight."
  },
  {
    id: "a0556c29-9a1b-4e29-bd05-9adfb099f86e",
    title: "Foggy Forest",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1",
    description: "Tall trees surrounded by mist."
  },
  {
    id: "889e0c4a-2709-46d0-92c9-b9b3d01a55fb",
    title: "Lake Reflection",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    description: "Calm lake reflecting distant mountains."
  },
  {
    id: "3ccbd55c-e2a9-40ae-a933-99ac93d3f5b8",
    title: "Snowy Cabin",
    url: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
    description: "A winter cabin covered in snow."
  },
  {
    id: "ad2d9d93-c216-4a62-94ef-aa87c2fa3c8f",
    title: "Road Through Hills",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fit=crop&w=1200",
    description: "A long road through rolling hills."
  },

  {
    id: "d0f5ee49-e326-42ac-970a-f53cb6a1da3b",
    title: "Starry Sky",
    url: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3",
    description: "A star-filled night sky above mountains."
  },
  {
    id: "50de5873-c3dd-4fb8-823d-4c5131d52fb3",
    title: "Tropical Beach",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fit=crop",
    description: "Palm trees and clear turquoise water."
  },
  {
    id: "e0e8cf2c-67e4-4812-ae0e-7ba2701b6c33",
    title: "Rainy Window",
    url: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    description: "Raindrops sliding down a window."
  },
  {
    id: "90bc4801-6b3b-44df-bdfe-e467f4df2c22",
    title: "Colorful Street",
    url: "https://images.unsplash.com/photo-1506806732259-39c2d0268443",
    description: "Bright and lively street corner."
  },
  {
    id: "ae0d3dfb-07bb-43a1-9ce1-a72dfd3ac0f1",
    title: "Autumn Leaves",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    description: "Leaves covering the ground in autumn."
  },

  {
    id: "5b6cc7f4-2787-4cae-aa01-0368f8b8f542",
    title: "Green Valley",
    url: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a",
    description: "A lush green valley surrounded by hills."
  },
  {
    id: "9109baa6-087f-4a31-8320-3e24c4d9ac87",
    title: "Cliffside Coast",
    url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5",
    description: "Steep cliffs overlooking the sea."
  },
  {
    id: "5e612e9c-b8c8-45cb-8615-88e3d7851aaf",
    title: "Bridge at Sunset",
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    description: "A bridge stretching across calm waters."
  },
  {
    id: "746167d0-6d95-4c00-8e5a-53d8d29f30c7",
    title: "Night Highway",
    url: "https://images.unsplash.com/photo-1509223197845-458d87318791",
    description: "Long exposure of traffic at night."
  },
  {
    id: "ad52cf72-b479-4bae-b3da-2b10b9141885",
    title: "Cherry Blossoms",
    url: "https://images.unsplash.com/photo-1458571037717-9134e1c3c3c4",
    description: "Pink blossoms blooming in spring."
  },

  {
    id: "6cec9d49-2281-4c57-97af-bbcb43c3a1b1",
    title: "Calm Lake",
    url: "https://images.unsplash.com/photo-1494783367193-149034c05e8f",
    description: "Golden sunrise over a still lake."
  },
  {
    id: "d53a9965-7bdd-4ae2-baea-0adbc4e5d77f",
    title: "River Rapids",
    url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
    description: "Powerful river water crashing over rocks."
  },
  {
    id: "d708b4cb-022d-47dc-9296-db1f9e1e6f41",
    title: "Ancient Temple",
    url: "https://images.unsplash.com/photo-1505842465776-3b4953ca4f44",
    description: "Stone temple standing for centuries."
  },
  {
    id: "f9c0d3b4-4823-4cbf-97b6-4e0aec1873d0",
    title: "Hot Air Balloons",
    url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    description: "Balloons rising over the desert."
  },
  {
    id: "800d8a1c-aac1-4a0c-9b88-87a32fbffad2",
    title: "Misty Mountains",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format",
    description: "Mountains disappearing into mist."
  },

  {
    id: "4c8dc8a4-4fbc-4fe7-9b39-5f9032fca910",
    title: "Cozy Fireplace",
    url: "https://images.unsplash.com/photo-1455587734955-081b22074882",
    description: "Warm fire crackling in a cabin."
  },
  {
    id: "c0ecff36-b05b-46c4-bc4b-6d1221fddf3b",
    title: "City Skyline",
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    description: "A skyline glowing with sunset light."
  },
  {
    id: "6f86a250-589f-44a7-9180-138b5d4a2d05",
    title: "Lavender Fields",
    url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    description: "Purple lavender fields stretching endlessly."
  },
  {
    id: "9fc82dd5-9f4b-44a3-9956-9376b716b0d0",
    title: "Sand Dunes",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy",
    description: "Golden dunes shaped by the wind."
  },
  {
    id: "dacf6526-e3cb-4794-bdf2-df5c2863e5c4",
    title: "Foggy Lake",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format",
    description: "A fog-covered lake at sunrise."
  },

  {
    id: "e3bbe573-2a7c-47d4-9721-530f8b99c47d",
    title: "Glass Buildings",
    url: "https://images.unsplash.com/photo-1467987506553-8f3916508521",
    description: "Modern skyscrapers reflecting sunlight."
  },
  {
    id: "c9d2f994-6f0f-4f56-8bde-2035dc55f072",
    title: "Rocky Mountains",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fit=crop",
    description: "Sharp peaks reaching to the sky."
  },
  {
    id: "f4798fdb-c80b-48d6-a4df-1dd9814e687f",
    title: "Frozen Lake",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    description: "A lake frozen solid during winter."
  },
  {
    id: "5cb0a0c7-f42c-4841-a673-149a9a6af90f",
    title: "Country Road",
    url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
    description: "A quiet road stretching across fields."
  },
  {
    id: "38c46574-d4ef-45bb-9ac0-d6c37afc94f8",
    title: "Sunlit Forest",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?fm=jpg",
    description: "Sunlight shining through trees."
  },

  {
    id: "f71232d3-12ff-43b4-895e-f1361e3814cf",
    title: "Crystal Water",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    description: "Clear water revealing stones below."
  },
  {
    id: "b1976e28-c4fa-486d-92df-8752cbf0fa44",
    title: "Urban Alley",
    url: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format",
    description: "A graffiti-filled alleyway."
  },
  {
    id: "e6d536f2-ae8a-4ccd-b7e2-a4c9f2916caf",
    title: "Fishing Boats",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format",
    description: "Boats resting near the harbor."
  },
  {
    id: "17372135-991b-4f84-b98a-aa2426e1a3a2",
    title: "Lone Tree",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?fm=jpg",
    description: "A single tree standing in a vast field."
  },
  {
    id: "bcb9d646-9c8d-4f96-a068-297c068e2ad6",
    title: "Rolling Clouds",
    url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format",
    description: "Clouds drifting across the sky."
  }
];

// Get all photos
export function getPhotos(): Photo[] {
  return photos;
}

// Get a single photo by ID
export function getPhotoById(id: string): Photo | undefined {
  return photos.find(photo => photo.id === id);
}
