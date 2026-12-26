import { About } from "@/components/Sections";
export const metadata = { title: "About" };
export default function Page() {
  return (
    <div className="wrap standalone">
      <About standalone />
    </div>
  );
}
