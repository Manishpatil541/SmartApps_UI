import { PropTypes } from "prop-types";
import StageP2 from "./StageP2";
import StageP3 from "./StageP3";
import StageP4 from "./StageP4";
import StageP5 from "./StageP5";
import { STAGEP1, STAGEP2, STAGEP3, STAGEP4, STAGEP5 } from "./constants";
import { Tab, Tabs } from "react-bootstrap";

function Stage(props) {
  switch (props.customer.current_stage) {
    case STAGEP5:
    case STAGEP4:
      return (
        <Tabs
          id="controlled-tab-example"
          defaultActiveKey="stagep5"
          transition={false}
        >
          <Tab key="stagep2" eventKey="stagep2" title="Stage P2">
            <StageP2 {...props} />
          </Tab>
          <Tab key="stagep3" eventKey="stagep3" title="Stage P3">
            <StageP3 {...props} />
          </Tab>
          <Tab key="stagep4" eventKey="stagep4" title="Stage P4">
            <StageP4 {...props} />
          </Tab>
          <Tab key="stagep5" eventKey="stagep5" title="Stage P5">
            <StageP5 {...props} />
          </Tab>
        </Tabs>
      );

    case STAGEP3:
      return (
        <Tabs
          id="controlled-tab-example"
          defaultActiveKey="stagep4"
          transition={false}
        >
          <Tab key="stagep2" eventKey="stagep2" title="Stage P2">
            <StageP2 {...props} />
          </Tab>
          <Tab key="stagep3" eventKey="stagep3" title="Stage P3">
            <StageP3 {...props} />
          </Tab>
          <Tab key="stagep4" eventKey="stagep4" title="Stage P4">
            <StageP4 {...props} />
          </Tab>
        </Tabs>
      );

    case STAGEP2:
      return (
        <Tabs
          id="controlled-tab-example"
          defaultActiveKey="stagep3"
          transition={false}
        >
          <Tab key="stagep2" eventKey="stagep2" title="Stage P2">
            <StageP2 {...props} />
          </Tab>
          <Tab key="stagep3" eventKey="stagep3" title="Stage P3">
            <StageP3 {...props} />
          </Tab>
        </Tabs>
      );

    case STAGEP1:
    default:
      return (
        <Tabs
          id="controlled-tab-example"
          defaultActiveKey="stagep2"
          transition={false}
        >
          <Tab key="stagep2" eventKey="stagep2" title="Stage P2">
            <StageP2 {...props} />
          </Tab>
        </Tabs>
      );
  }
}

Stage.propTypes = {
  customer: PropTypes.object.isRequired,
};

export default Stage;
