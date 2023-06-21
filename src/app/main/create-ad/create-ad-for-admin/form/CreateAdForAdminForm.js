import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import React, { useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";

function CreateAdForAdminForm() {
  const [loading, setLoading] = useState(false);

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonFormHeader
          // handleSubmit={handleSubmit}
          title={"Create Ad For Admin"}
        />
      }
      content={loading ? <FuseLoading /> : <>Create Ad for Admin</>}
    />
  );
}

export default CreateAdForAdminForm;
