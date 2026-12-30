import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { HowItWorks } from "@/components/HowItWorks";
import { ValidatorApp } from "@/components/ValidatorApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#F8FAFC] text-[#102A43] transition-colors duration-150">
      <ValidatorApp>
        <HowItWorks />
        <About />
      </ValidatorApp>
      <Footer />
    </div>
  );
}
