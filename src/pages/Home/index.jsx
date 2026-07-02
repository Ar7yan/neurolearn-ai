import Hero from './Hero';
import ContinueLearning from './ContinueLearning';
import Features from './Features';
import Categories from './Categories';
import Testimonials from './Testimonials';

const Home = () => {
  return (
    <div className="relative">
      <Hero />
      <ContinueLearning />
      <Features />
      <Categories />
      <Testimonials />
    </div>
  );
};

export default Home;