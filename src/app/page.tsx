import Banner from "@/component/Banner";
import Services from "@/component/Sarvices";
import WhyChooseUs from "@/component/Whychoseus";
import Image from "next/image";
import AboutUs from "./about/page";
import Feautresection from "@/component/Feautresection";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <Feautresection></Feautresection>
      <WhyChooseUs></WhyChooseUs>
      <Services></Services>
      <AboutUs></AboutUs>
    </div>
  );
}
