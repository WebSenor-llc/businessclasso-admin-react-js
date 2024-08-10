import FusePageCarded from "@fuse/core/FusePageCarded";
import Daily from "./Daily";
import Weekly from "./Weekly";
import Monthly from "./Monthly";
import Quarterly from "./Quarterly";
import HalfYearly from "./HalfYearly";

const Report = ({ user }) => {
  const store_id = user?.data?.selected_store?.id;

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      content={
        <div className="p-10 grid gap-10">
          <Daily store_id={store_id} />
          <Weekly store_id={store_id} />
          <Monthly store_id={store_id} />
          <Quarterly store_id={store_id} />
          <HalfYearly store_id={store_id} />
        </div>
      }
    />
  );
};

export default Report;
