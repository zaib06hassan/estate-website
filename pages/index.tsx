import HeroSection from "../app/components/home/HeroSection";
import ServiceSection from "../app/components/home/ServiceSection";
import ChooseSection from "../app/components/home/ChooseSection";
import MessageSection from "../app/components/home/MessageSection";
import ScheduleSection from "../app/components/home/ScheduleSection";



{/* <style>
.tech-icon {
  transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
}
</style> */}
export default function Home() {
  return (
    <div>
      <HeroSection />
          <ServiceSection />
            <ChooseSection />
                 <MessageSection />
                      <ScheduleSection />
                
      
    </div>
  );
}
