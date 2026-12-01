import "server-only";

import { cookies as getCookies } from "next/headers";

interface Props {
  prefix: string;
  value: string;
}

export const generateAuthCookie = async ({
  prefix,
  value,
}: Props) => {
  const cookies = await getCookies();
  const isProduction = process.env.NODE_ENV === "production";
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN?.split(":")[0];
  const isLocalhost = !rootDomain || rootDomain === "localhost";

  cookies.set({
    name: `${prefix}-token`,
    value,
    httpOnly: true,
    path: "/",
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
    ...(isProduction && !isLocalhost ? { domain: rootDomain } : {}),
  });
} 