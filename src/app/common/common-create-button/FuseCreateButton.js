import { Button } from "@mui/material"
import { useNavigate } from "react-router-dom"

function FuseCreateButton({ title, url }) {
    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate(url)
    }

    return (
        <div className="mx-4">
            <Button
                size="small"
                color="secondary"
                onClick={handleNavigate}
            >
                {title}
            </Button>
        </div>
    )
}

export default FuseCreateButton