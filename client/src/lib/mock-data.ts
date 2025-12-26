import heroImage from "@assets/generated_images/hero_image_of_a_photographer_in_studio.png";
import mountainImage from "@assets/generated_images/mountain_landscape_sunset.png";
import urbanImage from "@assets/generated_images/urban_street_neon_rain.png";
import portraitImage from "@assets/generated_images/artistic_portrait_with_flowers.png";

export interface Image {
  id: string;
  url: string;
  title: string;
  author: string;
  price: number;
  category: string;
}

export const MOCK_IMAGES: Image[] = [
  {
    id: "1",
    url: mountainImage,
    title: "Alpine Sunset",
    author: "Elena Rivers",
    price: 45,
    category: "Nature",
  },
  {
    id: "2",
    url: urbanImage,
    title: "Neon Rain",
    author: "Kai Sato",
    price: 30,
    category: "Urban",
  },
  {
    id: "3",
    url: portraitImage,
    title: "Floral Dreams",
    author: "Sarah Jenkins",
    price: 60,
    category: "Portrait",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=800",
    title: "Morning Mist",
    author: "David Chen",
    price: 25,
    category: "Nature",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    title: "Camera Lens",
    author: "Marc Johnson",
    price: 15,
    category: "Photography",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1552168324-d612d77725e3?auto=format&fit=crop&q=80&w=800",
    title: "City Lights",
    author: "Anna Wu",
    price: 40,
    category: "Urban",
  },
];

export const HERO_IMAGE = heroImage;
