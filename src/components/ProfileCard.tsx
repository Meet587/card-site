import profilePhoto from "@/assets/profile-photo.jpg";
import { Button } from "@/components/ui/button";
import { Github, Globe, Instagram, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

export const ProfileCard = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Main Card */}
      <div className="bg-white border-[2px] p-12 shadow-2xl relative z-10 box-shadow">
        {/* Profile Photo */}
        <div className="flex justify-start mb-8">
          <div className="w-32 h-32 p-[3px] rounded-full border-[3px] overflow-hidden shadow-lg">
            <div className="w-full h-full overflow-hidden rounded-full">
              <Image
                src={profilePhoto}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-4xl font-medium text-start mb-6 text-foreground font-['Sora']">
          Meet Rakholiya
        </h1>

        {/* Bio */}
        <p className="text-start text-lg text-foreground/80 mb-8 max-w-xl mx-auto leading-relaxed">
          Love traveling, meeting new people, and learning about different
          cultures with a calm, curious mindset. A full-stack developer who
          specializes in building scalable CRM systems.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-start mb-12">
          <Button
            variant="orange"
            size="lg"
            asChild
            className="font-semibold box-shadow"
          >
            <a
              href="mailto:meet.rakholiya.w1@gmail.com"
              aria-label="meet.rakholiya.w1@gmail.com"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
          </Button>
          <Button
            variant="blue"
            size="lg"
            asChild
            className="font-semibold box-shadow"
          >
            <a
              href="https://www.linkedin.com/in/meet587/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-5 h-5" />
              Message
            </a>
          </Button>
        </div>

        {/* Divider */}
        <div className="border-t-2 mb-8"></div>

        {/* Social Links */}
        <div className="flex justify-start gap-6">
          <a
            href="https://www.instagram.com/meet.rakholiya.587/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:scale-110 transition-transform"
            aria-label="Instagram"
          >
            <Instagram className="w-7 h-7" />
          </a>
          <a
            href="https://www.linkedin.com/in/meet587/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:scale-110 transition-transform"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-7 h-7" />
          </a>
          <a
            href="https://github.com/Meet587"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:scale-110 transition-transform"
            aria-label="GitHub"
          >
            <Github className="w-7 h-7" />
          </a>
          <a
            href="https://www.meetrakholiya.website/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:scale-110 transition-transform"
            aria-label="Website"
          >
            <Globe className="w-7 h-7" />
          </a>
        </div>
      </div>
    </div>
  );
};
