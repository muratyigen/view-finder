import { getAllPins } from "@/lib/db/pins";
import { mapPin, coverPhotoFromPin } from "@/lib/db/mappers";
import HomeClient from "@/components/HomeClient";

export const revalidate = 60;

export default async function HomePage(props: PageProps<"/">) {
  const searchParams = await props.searchParams;
  const query = typeof searchParams?.q === "string" ? searchParams.q : "";

  const dbPins = await getAllPins();
  const pins = dbPins.map(mapPin);
  const photos = dbPins
    .map(coverPhotoFromPin)
    .filter((p): p is NonNullable<typeof p> => p !== null);

  return <HomeClient pins={pins} photos={photos} users={[]} searchQuery={query} />;
}
