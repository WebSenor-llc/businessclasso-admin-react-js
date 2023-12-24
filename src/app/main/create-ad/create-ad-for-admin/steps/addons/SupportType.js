import { Button, FormControl, FormControlLabel, Radio, RadioGroup, Tooltip, Typography } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import ChatIcon from "@mui/icons-material/Chat";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function SupportType({ watch, setModalData, setShowDeleteModal, setValue }) {
    return (
        <div className="mt-10">
            <div className="flex justify-between">
                <div className="font-semibold flex items-center gap-5">
                    Enable call/chat
                    <Tooltip>
                        <InfoOutlinedIcon />
                    </Tooltip>
                </div>
                {watch("support_type.primary_key") && (
                    <div>
                        <Button
                            variant="contained"
                            className="primary-color"
                            onClick={() => {
                                setModalData({ data: watch("support_type"), type: "add-on" });
                                setShowDeleteModal(true);
                            }}
                        >
                            Clear
                        </Button>
                    </div>
                )}
            </div>
            <div className="font-medium my-2">
                Choose one option support for free
            </div>
            <FormControl>
                <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    name="radio-buttons-group"
                    className="grid grid-cols-2"
                    onChange={(e) => setValue("support_type.type", e.target.value)}
                    value={watch("support_type.type")}
                >
                    <FormControlLabel
                        value="call"
                        control={<Radio />}
                        label={
                            <div className="flex items-center gap-2">
                                <div>
                                    <CallIcon />
                                </div>
                                <Typography>Call</Typography>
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
                                <Typography>Chat</Typography>
                            </div>
                        }
                    />
                </RadioGroup>
            </FormControl>
        </div>
    )
}

export default SupportType