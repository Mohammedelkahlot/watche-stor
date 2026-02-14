import Hero from "./componants/Hero";
import About from "./About/page";
import BestSeller from "./componants/BestSeller";
import { CounterProvider } from "./Context/Counter";
import Testimonials from "./componants/Testimonials";

export default function Home() {
  return (
<CounterProvider>
  <div className="">
    <Hero/>
    <About/>
    <BestSeller/>
    <Testimonials/>
  </div>
</CounterProvider>
  );
}