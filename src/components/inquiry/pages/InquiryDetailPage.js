import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Panel } from "primereact/panel";
import Spinner from "../../../hoc/Spinner/Spinner";
import InquiryService from "../service";
import EditInquirySideBar from "../crud/EditInquirySideBar";
import { InquiryRefreshContext } from "../context";

const inquiryService = new InquiryService();
export function InquiryDetailPage() {
  // get Inquiry id from url param
  let { InquiryId } = useParams();

  const [irr_no, setIrr_no] = useState();

  const getInquiry = () => {
    inquiryService.getInquiryDetails(InquiryId).then((data) => setIrr_no(data));
  };

  useEffect(() => {
    inquiryService.getInquiryDetails(InquiryId).then((data) => setIrr_no(data));
  }, [InquiryId]);

  return (
    <InquiryRefreshContext.Provider value={getInquiry}>
      {irr_no ? (
        <div className="grid">
          <div className="col-12 md:col-8 md:col-offset-2">
            <Panel header="Inquiry Detail">
              <EditInquirySideBar inquiry={irr_no} />
            </Panel>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </InquiryRefreshContext.Provider>
  );
}
