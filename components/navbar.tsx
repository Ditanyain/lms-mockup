"use client";
import Link from "next/link";

import { Container } from "./container";
import { DevModeSwitcher } from "./dev-mode-switcher";
import { UserSwitcher } from "./user-switcher";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b">
      <Container className="flex items-center justify-between h-14">
        <span className="font-bold tracking-tight text-lg">
          <Link href="/" className="flex gap-2 items-center">
            Ditanyain LMS
          </Link>
        </span>

        <div className="flex items-center gap-2">
          <DevModeSwitcher />
          <UserSwitcher />
        </div>
      </Container>
    </header>
  );
};

export { Navbar };
