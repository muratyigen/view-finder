import { pins, photos, users } from "@/lib/data";
import HomeClient from "@/components/HomeClient";

export default function HomePage() {
  return <HomeClient pins={pins} photos={photos} users={users} />;
}
