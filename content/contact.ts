import { asset } from "@/content/asset";
import { footer } from "@/content/shared";

export const contact = {
  info: {
    subtitle: "Our team is ready to assist you with your commercial kitchen and HVAC needs. Reach out to us through any of the following channels.",
    items: [
      { icon: "phone",  title: "Phone",          value: "+971 4 239 2882" },
      { icon: "mail",   title: "Email",           value: "sales@avanteuae.com" },
    ],
  },
  // Portrait (1080x1350) clip shown in a 16:9 box, pinned to the top so the bottom is trimmed.
  // Clicking it opens Avante's LinkedIn page, the same link as the footer.
  video: {
    mp4: asset("/Videos/contact-linkedin.mp4"),
    href: footer.social.find((s) => s.icon === "linkedin")!.href,
    label: "Follow us on LinkedIn",
  },
  form: {
    heading: "Send us a Message",
    submitLabel: "SEND MESSAGE",
    inquiryTypes: ["General Enquiry", "Products", "Services"],
  },
};
