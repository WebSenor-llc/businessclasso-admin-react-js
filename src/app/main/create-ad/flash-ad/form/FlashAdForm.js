import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CreateFlashAdSchema } from "../schema";

const steps = [
    "Basic Information",
    "Preview",
];

function FlashAdForm() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const [adStatus, setAdStatus] = useState(null);
    const [activeStep, setActiveStep] = useState(0);
    const [banners, setBanners] = useState([]);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [adData, setAdData] = useState(null);
    const {
        handleSubmit,
        setValue,
        control,
        watch,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(CreateFlashAdSchema)
    });

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setValue("active_step", activeStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
        setValue("active_step", activeStep - 1);
    };

    const onSubmit = (data, event) => {
        if (activeStep != 1) {
            handleNext();
        } else {
            console.log(data)
            console.log(event.nativeEvent.submitter.name)
        }
    }

    return (
        <div>FlashAdForm</div>
    )
}

export default FlashAdForm