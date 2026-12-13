import { notFound } from "next/navigation";
import Studio from "./studio";

export default function StudioPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Studio />;
}
