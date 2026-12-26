import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";

const profile = {
  name: "김개발",
  bio: "풀스택 개발자",
  imageUrl: "https://placehold.co/150x150/orange/white",
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-4 py-12">
      <Profile
        name={profile.name}
        bio={profile.bio}
        imageUrl={profile.imageUrl}
      />
      <LinkList />
    </main>
  );
}
