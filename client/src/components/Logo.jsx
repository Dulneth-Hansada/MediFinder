import { Link } from "react-router-dom";

import logoMark from "../assets/icons/logo-mark.svg";

export default function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5 text-h3 text-ink">
      <img src={logoMark} width="26" height="26" alt="" />
      MediFinder
    </Link>
  );
}
