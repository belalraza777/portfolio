import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { profile } from "@/data/profile";

export default function Socials({ size = 20 }: { size?: number }) {
  const items = [
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
    {
      label: "Email",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
      Icon: FaEnvelope,
    },
  ];

  return (
    <div className="flex items-center gap-3">
      {items.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-muted backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-pink/50 hover:bg-pink/15 hover:text-white hover:shadow-lg hover:shadow-pink/10"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}