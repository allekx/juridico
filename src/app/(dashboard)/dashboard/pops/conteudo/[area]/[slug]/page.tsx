import { redirect } from "next/navigation";

export default function LegacyPopContentEditorPage() {
  redirect("/dashboard/pops/admin/procedures");
}