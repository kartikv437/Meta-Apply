import { getUniversitySlider } from "./universitySliderService";
import UniversitySliderClient from "./UniversitySliderClient";

export default async function UniversitySlider() {
  const slider = await getUniversitySlider();

  if (!slider || slider.slides.length === 0) {
    return null;
  } 

  return <UniversitySliderClient slider={slider} />;
}