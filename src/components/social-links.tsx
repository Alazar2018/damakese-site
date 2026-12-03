import { FacebookLogo, InstagramLogo, TiktokLogo } from "@phosphor-icons/react";
import { socials, studioEmail } from "@/lib/site";

const icons = {
  Instagram: InstagramLogo,
  Facebook: FacebookLogo,
  TikTok: TiktokLogo,
} as const;

export function SocialLinks({ tone = "lime" }: { tone?: "lime" | "green" }) {
  const ring =
    tone === "lime"
      ? "border-lime/50 text-lime hover:bg-lime hover:text-green"
      : "border-green/20 text-green hover:border-lime hover:bg-lime";

  return (
    <ul className="flex gap-3">
      {socials.map((item) => {
        const Icon = icons[item.label];
        return (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition duration-200 hover:-translate-y-0.5 ${ring}`}
            >
              <Icon size={18} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function StudioMail({ className }: { className?: string }) {
  return (
    <a href={`mailto:${studioEmail}`} className={className}>
      {studioEmail}
    </a>
  );
}
