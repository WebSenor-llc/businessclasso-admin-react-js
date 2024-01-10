import store from "app/store/index"
import { Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"
import galleryImage from "./images/gallery.png"
import { setPaymentMessageData, setShowPaymentMessageModal } from "app/store/paymentMessageSlice"

function RecommendedProducts({ products }) {
    const navigate = useNavigate()
    const { user } = store.getState()

    function handleViewProducts(store_id) {
        navigate(`apps/vendor-search/details/${store_id}`)
        store.dispatch(setShowPaymentMessageModal(false))
        store.dispatch(setPaymentMessageData(null))
    }

    return (
        <div className="mt-20 mb-20">
            <Typography className="text-center text-[20px] font-semibold"> Recommended Products </Typography>
            <div className="flex items-center flex-wrap justify-center gap-20">
                {products?.slice(0, 3).map((product, index) => (
                    <div
                        key={index}
                        onClick={() => handleViewProducts(product?.store_id)}
                        className="cursor-pointer m-10 flex w-full max-w-xs flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md"
                    >
                        {product?.images?.[0]?.image_src ? (
                            <img className="object-cover" src={product?.images?.[0]?.image_src} alt="product image" />
                        ) : (
                            <img className="object-cover" src={galleryImage} alt="product image" />
                        )}
                        <div className="mt-4 px-5 pb-5">
                            <Typography className="text-xl tracking-tight text-slate-900">
                                {product?.name}
                            </Typography>
                            <div className="mt-2 mb-5 flex items-center justify-between">
                                <Typography className="text-3xl font-bold text-slate-900">
                                    {user?.data?.selected_store?.currency_data?.symbol} {product?.sale_item_one?.per_product_price}
                                </Typography>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RecommendedProducts