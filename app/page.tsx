import WidgetOne from "@/components/WidgetOne";
import WidgetTwo from "@/components/WidgetTwo";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#272B30]">
  <div className="w-1/2"></div> {/* left side */}
  <div className="w-1/2 flex flex-col gap-6 p-8"> {/* right side */}
   <WidgetOne/>
   <WidgetTwo/>
  </div>
</div>
  );
}
