import { redirect } from "next/navigation";

export default function LegacyPopContentPage() {
  redirect("/dashboard/pops/admin");
}