import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

const DigitalScreenDetails = () => {
  const { id } = useParams();
  const [screen, setScreen] = useState(null);
  const [loading, setloading] = useState(false);

  const getDetails = async () => {
    try {
      setloading(true);
      const response = await apiService.getDigitalScreenDetails(id);
      if (response?.data) {
        setScreen(response?.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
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
        <CommonListHeader navigateBack title={"Digital Screen Details"} />
      }
      content={loading ? <FuseLoading /> : <div>s</div>}
    />
  );
};

export default DigitalScreenDetails;
