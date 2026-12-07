import { getTranslations } from "next-intl/server";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from "@/components/brand-icons";
import { siteConfig } from "@/lib/site-config";

const networks = [
  {
    name: "Facebook",
    url: siteConfig.facebookUrl,
    className: "social-facebook",
    Icon: FacebookIcon,
  },
  {
    name: "Instagram",
    url: siteConfig.instagramUrl,
    className: "social-instagram",
    Icon: InstagramIcon,
  },
  {
    name: "LinkedIn",
    url: siteConfig.linkedinUrl,
    className: "social-linkedin",
    Icon: LinkedInIcon,
  },
  {
    name: "TikTok",
    url: siteConfig.tiktokUrl,
    className: "social-tiktok",
    Icon: TikTokIcon,
  },
] as const;

export async function SocialLinks() {
  const t = await getTranslations("aria");
  const visible = networks.filter((network) => network.url.length > 0);
  if (visible.length === 0) return null;

  return (
    <ul className="social-row" aria-label={t("social")}>
      {visible.map((network) => (
        <li key={network.name}>
          <a
            className={`social-link ${network.className}`}
            href={network.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <network.Icon className="social-icon" />
            <span className="sr-only">{network.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
