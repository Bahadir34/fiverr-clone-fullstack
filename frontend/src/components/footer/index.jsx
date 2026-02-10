import { footerLinks } from "../../utils/constants";

const Footer = () => {
  return (
    <footer className="w-full p-5 border-t flex flex-wrap  max-2xl:justify-start  justify-center gap-20 border-zinc-200">
      {footerLinks.map((linkCategory, count) => (
        <div key={count} className="flex flex-col gap-10  ">
          <h3 className="self-start font-semibold">{linkCategory.name}</h3>
          <ul className="flex flex-col gap-3">
            {linkCategory.links.map((link, index) => (
              <li key={index} className="font-light">
                {link}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </footer>
  );
};
export default Footer;
