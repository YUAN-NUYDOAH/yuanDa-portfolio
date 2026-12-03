import { cookies, headers } from "next/headers";
import {
  detectLocale,
  isLocale,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  type Locale,
} from "./locale";

export async function getLocale(): Promise<Locale> {
  const headerList = await headers();
  const headerLocale = headerList.get(LOCALE_HEADER);
  if (isLocale(headerLocale)) return headerLocale;

  const cookieStore = await cookies();
  return detectLocale(
    headerList.get("accept-language"),
    cookieStore.get(LOCALE_COOKIE)?.value
  );
}
