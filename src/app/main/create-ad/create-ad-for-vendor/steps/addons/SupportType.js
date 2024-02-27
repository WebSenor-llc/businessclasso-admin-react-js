import { Button, Card, CardContent, FormControl, FormControlLabel, Radio, RadioGroup, Tooltip, Typography } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import ChatIcon from "@mui/icons-material/Chat";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function SupportType({ t, watch, setModalData, setShowDeleteModal, setValue }) {
    return (
        <div className="my-16 ">
            <Card>
                <CardContent>
                    <div className="flex justify-between mt-4">
                        <div className="font-600 text-18 flex items-center gap-5">
                            {t("ENABLECALLCHAT")}
                            <Tooltip title={t("ENABLECALLCHATMSG")}>
                                <InfoOutlinedIcon className="cursor-pointer" />
                            </Tooltip>
                            <div
                                className="text-sm font-300 text-primary cursor-pointer my-2  primary-color mx-3 rounded-md flex items-center p-2 px-4"
                                onClick={() => { setValue("support_type.type", "") }}
                            >
                                {t("RESET")}
                            </div>
                        </div>
                        {watch("support_type.primary_key") && (
                            <div>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => {
                                        setModalData({ data: watch("support_type"), type: "add-on" });
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    {t("CLEAR")}
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="font-medium my-8 text-gray-500 text-sm">
                        {t("CHOOSEONEOPTION")}
                    </div>
                    <FormControl>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            name="radio-buttons-group"
                            className="grid grid-cols-2"
                            onChange={(e) => setValue("support_type.type", e.target.value)}
                            value={watch("support_type.type") !== undefined ? watch("support_type.type") : ""}
                        >
                            <FormControlLabel
                                value="call"
                                control={<Radio />}
                                label={
                                    <div className="flex items-center gap-2">
                                        <div>
                                            <CallIcon />
                                        </div>
                                        <Typography>{t("CALL")}</Typography>
                                    </div>
                                }
                            />
                            <FormControlLabel
                                value="chat"
                                control={<Radio />}
                                label={
                                    <div className="flex items-center gap-2">
                                        <div>
                                            <ChatIcon />
                                        </div>
                                        <Typography>{t("CHAT")}</Typography>
                                    </div>
                                }
                            />
                        </RadioGroup>
                    </FormControl>
                </CardContent>
            </Card>
        </div>
    )
}

export default SupportType