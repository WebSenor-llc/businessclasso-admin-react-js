import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { FuseAutoCompleteFormsy, SelectFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { category_type } from "./fields_options";
import { MenuItem } from "@mui/material";
import apiService from "src/app/services/apiService/apiService";

function MetaCategoryForm() {
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const [metaCategory, setMetaCategory] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const MetaCategory = async () => {
        await apiService
          .getAllMetaCategoryData()
          .then((res) => {
            if (res.code === 200) {
              const temp = [];
              res?.data?.data?.forEach((item) => {
                temp.push({ id: item?.id, name: item?.name });
              });
              setMetaCategory(temp);
            }
          })
          .catch((error) => console.log(error));
      };
    
      useEffect(() => {
        console.log('hi');
        MetaCategory();
      }, []);

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonFormHeader
                    redirectUrl={"/apps/meta-category/list"}
                    title={"Meta Category"}
                //id={printing_id}
                //handleSubmit={handleSubmit}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-3xl">
                        <Formsy
                            //onValidSubmit={handleSubmit}
                            className="flex flex-col justify-center w-full"
                        >
                            <div className="grid gap-10 lg:grid-cols-2">

                                <FuseAutoCompleteFormsy
                                    label="Type"
                                    className="mx-4 mt-8 mb-16"
                                    name="type"
                                    options={category_type}
                                    variant="outlined"
                                    // value={form?.type}
                                    // serverError={errors?.type}
                                    required
                                //onSelectValueChange={onPropsReceiveChange}
                                />

                                <TextFieldFormsy
                                    label="Title"
                                    className="mx-4 mt-8 mb-16"
                                    name="name"
                                    //value={form?.title}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                />

                                <SelectFormsy
                                    className="mx-4 mt-8 mb-20"
                                    name="status"
                                    label="Status"
                                    variant="outlined"
                                    required
                                // onChange={(e) =>
                                //     setForm({ ...form, ["status"]: e.target.value })
                                // }
                                // value={form?.status}
                                // serverError={errors?.status}
                                >
                                    <MenuItem value="Active">Active</MenuItem>
                                    <MenuItem value="Inactive">Inactive</MenuItem>
                                </SelectFormsy>

                                <FuseAutoCompleteFormsy
                                    label="Select Master Category"
                                    className="mx-4 mt-8 mb-16"
                                    name="parent_id"
                                    options={metaCategory}
                                    variant="outlined"
                                    // value={form?.type}
                                    // serverError={errors?.type}
                                    required
                                //onSelectValueChange={onPropsReceiveChange}
                                />
                            </div>
                        </Formsy>
                    </div>
                )
            }
        />
    );
}

export default MetaCategoryForm;