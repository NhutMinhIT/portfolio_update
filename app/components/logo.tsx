import Image from "next/image";
import avatar from "../../public/avatar.png";
import { profile } from "../data/shared";

/** The owner's illustrated avatar in a ring, and the name. */
export function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a className="logo" href={href}>
      <span className="logo__mark" aria-hidden="true">
        <Image className="logo__avatar" src={avatar} alt="" width={44} height={44} preload />
      </span>
      {profile.name}
    </a>
  );
}
