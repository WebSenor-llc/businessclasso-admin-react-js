import { IconButton, Paper, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import FilePresentOutlinedIcon from '@mui/icons-material/FilePresentOutlined';
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import apiService from "src/app/services/apiService/apiService";

function ChatFileUpload(props) {
    const { file, setShow, activeContactData } = props
    const [fileType, setFileType] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (file?.type?.startsWith("image/")) {
            setFileType("image")
        } else if (file?.type?.startsWith("video/")) {
            setFileType("video")
        } else {
            setFileType("document")
        }
    }, [file])

    const handleSendFile = (e) => {
        e.preventDefault()
        setLoading(true)
        const _payload = new FormData()
        _payload.append("content", file)
        _payload.append("content_type", 'image')
        _payload.append("to_user", activeContactData?.id)
        apiService.sendChat(activeContactData?.session?.id, _payload).then(res => {
            if (res?.data) {
                setShow(false)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <Paper className="h-full flex items-center justify-center relative">
            <div className="w-[60%] h-full max-h-[70%]">
                {fileType == 'image' && (
                    <img
                        src={file && URL.createObjectURL(file)}
                        className="w-full h-full rounded-md"
                    />
                )}
                {fileType == 'video' && (
                    <video
                        src={file && URL.createObjectURL(file)}
                        controls
                        className="h-full rounded-md"
                    />
                )}
                {fileType == 'document' && (
                    <div className="text-center">
                        <FilePresentOutlinedIcon className="text-[darkgray] text-[200px]" />
                        <Typography className="font-medium text-[darkgray] text-center">
                            {file?.name}
                        </Typography>
                    </div>
                )}

                <div className="text-center mt-20">
                    <IconButton
                        disabled={!!loading}
                        className="disabled:opacity-30"
                        size="large"
                        onClick={handleSendFile}
                    >
                        <FuseSvgIcon className="rotate-90" color="action">
                            heroicons-outline:paper-airplane
                        </FuseSvgIcon>
                    </IconButton>
                </div>
            </div>

            <div className="absolute top-[30px] right-[50px]">
                <IconButton onClick={() => setShow(false)}>
                    <CloseOutlinedIcon />
                </IconButton>
            </div>
        </Paper>
    )
}

export default ChatFileUpload