import { Card, CardContent, Typography } from "@mui/material";
import React, { useState } from "react";

function Preview({ t, watch }) {
    const [banners, setBanners] = useState(watch("banners"));

    return (
        <React.Fragment>
            <Card className="py-16">
                <CardContent>
                    <div className="grid sm:flex gap-10">
                        {banners?.length > 0 &&
                            banners?.map((item, index) => {
                                return (
                                    <div className="rounded-full" key={index}>
                                        {watch("ad_type")?.id == 'Banner' ? (
                                            <img
                                                src={
                                                    banners?.[0]?.primary_key ? banners?.[0]?.url : URL.createObjectURL(banners?.[0]?.url)
                                                }
                                                className="h-[200px] min-w-[250px] w-[250px] md:h-[300px] md:min-[350px] 
                                                md:w-[350px] rounded-md"
                                                alt=""
                                            />
                                        ) : (
                                            <video
                                                src={
                                                    banners?.[0]?.primary_key ? banners?.[0]?.url : URL.createObjectURL(banners?.[0]?.url)
                                                }
                                                className="min-w-[250px] w-[250px] md:h-[300px] md:min-[350px] 
                                                md:w-[350px] rounded-md"
                                            />
                                        )}
                                    </div>
                                );
                            })}
                    </div>

                    <div className="flex gap-5 mt-10">
                        <Typography className="font-medium">{t("CAMPAIGNNAME")} : {watch("campaign_name")}</Typography>
                    </div>

                    {watch("captions") && (
                        <div className="flex gap-5 mt-10">
                            <Typography className="font-medium">{t("CAPTION")} : {watch("captions")}</Typography>
                        </div>
                    )}

                    {watch("campaign_description") && (
                        <div className="flex gap-5 mt-10">
                            <Typography className="font-medium">{t("DESCRIPTION")} : {watch("campaign_description")}</Typography>
                        </div>
                    )}
                </CardContent>
            </Card>
        </React.Fragment>
    )
}

export default Preview