import { FuseAutoCompleteFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import Formsy from "formsy-react";
import { useState } from "react";

const options = [
  { id: "Banner", name: "Banner" },
  { id: "Video", name: "Video" },
];

function BasicInformation({ form, setForm }) {
  const [isImageUpload, setIsImageUpload] = useState(false);

  const handleChange = (data) => {
    if (data.id === "Banner") {
      setIsImageUpload(true);
    } else {
      setIsImageUpload(false);
    }
  };

  return (
    <Formsy
      // onValidSubmit={handleSubmit}
      className="flex flex-col justify-center w-full"
    >
      <div className="my-7 grid md:grid-cols-2 max-w-3xl">
        <FuseAutoCompleteFormsy
          label="Ad Type"
          className="mx-4 mt-8 mb-16"
          name="ad_type"
          options={options}
          value={form?.ad_type}
          onSelectValueChange={handleChange}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="number"
          name="total_budget"
          label="Ad Rate"
          value={form?.total_budget}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="text"
          name="campaign_name"
          label="Campaign Name"
          value={form?.campaign_name}
          variant="outlined"
        />

        <TextFieldFormsy
          className="mx-4 mt-8 mb-16"
          type="text"
          name="campaign_description"
          label="Campaign Description"
          value={form?.campaign_description}
          variant="outlined"
        />
      </div>
    </Formsy>
  );
}

export default BasicInformation;
