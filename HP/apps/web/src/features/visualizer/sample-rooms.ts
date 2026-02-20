export interface SampleRoom {
  id: string;
  label: string;
  thumbnailUrl: string;
  fullUrl: string;
}

export const sampleRooms: SampleRoom[] = [
  {
    id: 'living-room',
    label: 'Living Room',
    thumbnailUrl: '/samples/living-room.png',
    fullUrl: '/samples/living-room.png',
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    thumbnailUrl: '/samples/bedroom.png',
    fullUrl: '/samples/bedroom.png',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    thumbnailUrl: '/samples/kitchen.png',
    fullUrl: '/samples/kitchen.png',
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    thumbnailUrl: '/samples/bathroom.png',
    fullUrl: '/samples/bathroom.png',
  },
  {
    id: 'dining-room',
    label: 'Dining Room',
    thumbnailUrl: '/samples/dining-room.png',
    fullUrl: '/samples/dining-room.png',
  },
];
