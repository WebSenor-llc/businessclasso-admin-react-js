import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon/FuseSvgIcon";
import { FuseAutoCompleteFormsy, SelectFormsy, TextFieldFormsy } from "@fuse/core/formsy";
import { MenuItem } from "@mui/material";
import { Box } from "@mui/system";
import { lighten } from "@mui/material/styles";
import Formsy from "formsy-react";
import React, { useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";

function ManagePrintingForm() {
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
                    redirectUrl={"/apps/manage-printing/list"}
                    title={"Printing"}
                //   id={commission_id}
                //   handleSubmit={handleSubmit}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-3xl">
                        <Formsy
                            //   onValidSubmit={handleSubmit}
                            className="flex flex-col justify-center w-full"
                        >
                            <div className="grid gap-10 lg:grid-cols-2">
                                <FuseAutoCompleteFormsy
                                    label="Title"
                                    className="mx-4 mt-8 mb-16"
                                    name="title"
                                    options={''}
                                    variant="outlined"
                                    required
                                />

                                <FuseAutoCompleteFormsy
                                    label="Price"
                                    className="mx-4 mt-8 mb-16"
                                    name="price"
                                    options={''}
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
                                    label="Description"
                                    className="mx-4 mt-8 mb-16"
                                    name="description"
                                    options={''}
                                    variant="outlined"
                                    required
                                />

                                <Box
                                    sx={{
                                        backgroundColor: (theme) =>
                                            theme.palette.mode === "light"
                                                ? lighten(theme.palette.background.default, 0.4)
                                                : lighten(theme.palette.background.default, 0.02),
                                    }}
                                    component="label"
                                    htmlFor="button-file"
                                    className="productImageUpload flex items-center justify-center relative 
                min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
                shadow hover:shadow-lg"
                                >
                                    <input
                                        // accept={
                                        //     isBannerUpload ? "image/*" : "video/mp4,video/x-m4v,video/*"
                                        // }
                                        className="hidden"
                                        id="button-file"
                                        type="file"
                                    // onChange={handleFileChange}
                                    />
                                    <FuseSvgIcon size={32} color="action">
                                        heroicons-outline:upload
                                    </FuseSvgIcon>
                                </Box>

                            </div>
                        </Formsy>
                    </div>
                )
            }
        />
    );
}

export default ManagePrintingForm;