import Navbar from "../components/Navbar/Navbar";
// import Carousel from "../components/carousel/carousel";
import HeroAbout from "../components/about/heroAbout";
import Cursor from "../components/cursor/cursor";
import RecentWorks from "../components/recent/recent";
// import Onam from "../components/onam-series/onam";
import Fitness from "../components/fitness/fitness";
import Commercial from "../components/commercial/commercial";
import Wedding from "../components/wedding/wedding";
import Tamil from "../components/tamil/tamil";
import Footer from "../components/footer/footer";
import Servicez from '../components/servicez/servicez';
import BeforeAfter from "../components/beforeAfter/beforeAfter";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroAbout />
      <Cursor />
      <RecentWorks />
      <BeforeAfter
        title="ColorsByAshif"
        beforeSrc="/video/Radhima_Before.mp4"
        afterSrc="/video/Radhima_After.mp4"
      />
      <Wedding/>
      <Tamil/>
      <div id="services">
        <Servicez />
      </div>
      <Fitness/>
      <Commercial/>
      {/* <Watch/> */}
      <div id="contact">
        <Footer />
      </div>
    </div>
  )
}

export default Home