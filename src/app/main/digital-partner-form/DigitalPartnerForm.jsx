import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

const DigitalPartnerForm = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const getDetails = async () => {
    try {
      setLoading(true);
      const response = await apiService.getDigitalPartnerFieldsByFormId(formId);
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          navigateBack={() => navigate(-1)}
          title={"Digital Partner Form"}
        />
      }
      content={loading ? <FuseLoading /> : <div></div>}
    />
  );
};

export default DigitalPartnerForm;
