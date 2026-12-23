"use client";

import { config } from "@fortawesome/fontawesome-svg-core";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

config.autoAddCss = false;

interface FaArrowProps {
  className?: string;
}

export function FaArrowRight({ className = "size-3.5" }: FaArrowProps) {
  return (
    <FontAwesomeIcon
      icon={faArrowRight}
      aria-hidden="true"
      className={`inline-block shrink-0 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-hover/link:rotate-0 group-hover/card:rotate-0 hover:rotate-0 ${className}`}
    />
  );
}

export function FaArrowLeft({ className = "size-3.5" }: FaArrowProps) {
  return (
    <FontAwesomeIcon
      icon={faArrowLeft}
      aria-hidden="true"
      className={`inline-block shrink-0 transition-transform duration-300 ease-out group-hover:-translate-x-0.5 hover:-translate-x-0.5 ${className}`}
    />
  );
}

export function FaArrowUpRight({ className = "size-3.5" }: FaArrowProps) {
  return (
    <FontAwesomeIcon
      icon={faArrowRight}
      aria-hidden="true"
      className={`inline-block shrink-0 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-hover/link:rotate-0 group-hover/card:rotate-0 hover:rotate-0 ${className}`}
    />
  );
}
