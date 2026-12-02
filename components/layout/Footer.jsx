import Link from "next/link";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const columns = [
  {
    title: "Quick links",
    links: [
      "Shop",
      "Categories",
      "Features products",
      "Best Seller",
      "Contact us",
    ],
  },
  {
    title: "Company",
    links: ["Blogs", "Privacy policy", "Cookie policy", "Terms and conditions"],
  },
  {
    title: "Legal pages",
    links: [
      "Shipping and delivery",
      "Returns & refunds",
      "Warranty & guarantee",
    ],
  },
];

const socials = [
  { label: "Facebook", icon: FiFacebook },
  { label: "WhatsApp", icon: FaWhatsapp },
  { label: "Instagram", icon: FiInstagram },
];

export default function Footer() {
  return (
    <footer className="px-5 pb-6 md:px-10 md:pb-8 xl:px-14">
      <div className="flex flex-col gap-12 pt-12 pb-16 lg:flex-row lg:justify-between lg:gap-16 lg:pt-16 lg:pb-27">
        {/* brand */}
        <div className="flex max-w-xs flex-col gap-8 lg:justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xl font-medium tracking-tight">Nuvora</span>
            <p className="max-w-72 text-[15px] leading-snug tracking-tight text-white-70-3">
              Furniture, considered. Solid timber, honest joinery, and forms
              made to outlast trends and us
            </p>
          </div>

          <ul className="flex items-center gap-5">
            {socials.map(({ label, icon: Icon }) => (
              <li key={label}>
                <a
                  href="#"
                  aria-label={label}
                  className="text-white-1 hover:text-white-60-2"
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* link columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 md:gap-x-14 lg:gap-x-12"
        >
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="text-[12.5px] font-medium text-white-1 uppercase">
                {title}
              </h3>
              <ul className="mt-5 flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-[13px] leading-snug tracking-tight whitespace-nowrap text-white-70-3 hover:text-white-1"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* bottom bar */}
      <div className="h-px w-full bg-white-20-15" />
      <div className="flex flex-col gap-2 pt-6 text-[15px] tracking-tight text-white-60-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-white-1">© Nuvora 2027. All rights reserved.</p>
        <p className="text-base">
          Design &amp; Build by{" "}
          <span className="font-medium text-white-1">Your Name</span>
        </p>
      </div>
    </footer>
  );
}
