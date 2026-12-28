"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface ILinkBtn {
  link: string;
  text: string;
  style: string;
  activeStyle: string;
  icon: any;
}

export const LinkBtn = ({ link, text, style, activeStyle, icon }: ILinkBtn) => {
  const router = usePathname();

  return (
    <Link className={`${router === link && activeStyle} ${style}`} href={link}>
      <i>{icon}</i>

      <span>{text}</span>
    </Link>
  );
};
