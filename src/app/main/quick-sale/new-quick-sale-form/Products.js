import { IconButton, Typography, Button } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

function Products({ setProducts, products, setValue }) {

    function removeProduct(index) {
        const updated = products?.filter((item, key) => key != index && item)
        let total = 0
        updated?.map(item => {
            total += parseInt(item?.amount)
        })
        setValue("sale_total", total)
        setValue("payable_amount", total)
        setValue("products", updated)
        setProducts(updated)
    }

    function handleChangeQty(type, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts[index]
        if (type == 'increment') {
            productToUpdate.qty += 1
        } else {
            productToUpdate.qty -= 1
        }
        productToUpdate.amount = parseInt(productToUpdate.price) * parseInt(productToUpdate.qty)
        let total = 0
        updatedProducts?.map(item => {
            total += parseInt(item?.amount)
        })
        setValue("sale_total", total)
        setValue('payable_amount', total)
        setProducts(updatedProducts)
        setValue("products", updatedProducts)
    }

    return (
        <div className="mt-20 grid gap-10">
            <Typography className="text-lg font-medium">Added Items</Typography>
            <table>
                <thead style={{ background: 'aliceblue' }}>
                    <tr>
                        <th className="p-10 border"><Typography className="font-medium">Sr. No.</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Product Name</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Quantity</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Price</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Amount</Typography></th>
                        <th className="p-10 border"><DeleteOutlinedIcon /></th>
                    </tr>
                </thead>
                <tbody>
                    {products?.map((product, index) => (
                        <tr key={index}>
                            <td className="border" align="center">
                                <Typography>{index + 1}</Typography>
                            </td>
                            <td className="border" align="center">
                                <Typography>{product?.product_name}</Typography>
                            </td>
                            <td className="border p-[10px]" align="center">
                                <div className="flex justify-center items-center gap-20">
                                    <Button
                                        disabled={product?.qty == 1}
                                        onClick={() => handleChangeQty("decrement", index)}
                                    >
                                        -
                                    </Button>
                                    <input
                                        type="number"
                                        id="number-input"
                                        aria-describedby="helper-text-explanation"
                                        className="bg-gray-50 text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-fit p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                        placeholder="Quantity"
                                        disabled
                                        value={product?.qty}
                                    />
                                    <Button onClick={() => handleChangeQty("increment", index)}>
                                        +
                                    </Button>
                                </div>
                            </td>
                            <td className="border" align="center">
                                <Typography>{product?.price}</Typography>
                            </td>
                            <td className="border" align="center">
                                <Typography>{product?.amount}</Typography>
                            </td>
                            <td className="border" align="center">
                                <IconButton onClick={() => removeProduct(index)}>
                                    <DeleteOutlinedIcon sx={{ color: 'red' }} />
                                </IconButton>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Products