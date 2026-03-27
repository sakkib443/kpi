import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard/plan-builder");
}
