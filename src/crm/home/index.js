import DragableSection from "./LayoutSection/dragableSection";
import MetricWidget from "./LayoutSection/metricWidget";
import Header from "./Header/Header";

function Home(props) {
  return (
    <>
      <MetricWidget />
      <DragableSection />;
    </>
  );
}

export default Home;
