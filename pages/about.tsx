import HeroSection from "../app/components/about/HeroSection";
import StorySection from "../app/components/about/StorySection";
import ChooseSection from "../app/components/about/ChooseSection";





{/* <style>
.tech-icon {
  transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
}
</style> */}
export default function service() {
  return (
    <div>
      <HeroSection />
         <StorySection />
          <ChooseSection />
    </div>
  );
}
