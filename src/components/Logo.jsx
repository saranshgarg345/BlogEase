import React from "react";
import { Link } from "react-router-dom";
import MegaBlogLogo from "../assets/MegaBlog.png";

function Logo({ size = "h-14" }) {
  return (
    <Link to="/" className="inline-block">
      <img
        src={MegaBlogLogo}
        alt="BlogEase"
        className={`${size} object-contain`}
      />
    </Link>
  );
}

export default Logo;