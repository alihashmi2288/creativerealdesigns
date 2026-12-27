import { redirect } from "next/navigation";

/** The designs are listed in the portfolio, on their own tab. */
export default function UiUxIndex() {
  redirect("/portfolio#ui-design");
}
