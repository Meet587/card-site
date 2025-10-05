import { DecorativeBackground } from "@/components/DecorativeBackground";
import { ProfileCard } from "@/components/ProfileCard";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative bg-[hsl(var(--profile-gradient-start))]">
      <DecorativeBackground />
      <ProfileCard />
    </div>
  );
};

export default Index;
