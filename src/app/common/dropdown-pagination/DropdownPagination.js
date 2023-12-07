import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";

function DropdownPagination(props) {
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(0)
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(false)

    const getOptions = () => {
        setLoading(true)
        apiService.getDropdownDataWithPagination(props?.resource + `?page=${page}`)
            .then(res => {
                if (res?.code == 200 || res?.status == 200) {
                    setTotalPage(res?.data?.total)
                    const temp = []
                    res?.data?.data?.map(item => {
                        if (props?.resource == 'products') {
                            temp.push({ id: item?.id, label: item?.name, price: item?.price, selling_price: item?.selling_price, tax: item?.tax, stock: item?.product_stock?.total_qty || 0, purchase_item_id: item?.purchase_item_id, hsn_code: item?.hsn_code || '', barcode_no: item?.master_product?.barcode_no, product_master: item?.master_product, unit: item?.unit })
                        } else if (props?.resource == 'master-printing') {
                            temp.push({ id: item?.id, label: item?.title })
                        } else if (props?.resource == 'get-all-expenses') {
                            temp.push({ id: item?.id, label: item?.expense_name })
                        } else if (props?.resource?.includes('tax')) {
                            temp.push({ id: item?.slab, label: item?.slab })
                        } else {
                            temp.push({ id: item?.id, label: item?.name })
                        }
                    })
                    setOptions(temp)
                }
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false))
    };

    useEffect(() => {
        getOptions();
    }, [page]);

    const loadMoreOptions = (event) => {
        const listboxNode = event.currentTarget;
        if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
            if (page < totalPage) {
                setPage(page + 1)
            }
        } else if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.clientHeight) {
            if (page > 1) {
                setPage(page - 1)
            }
        }
    }

    return (
        <Autocomplete
            ListboxProps={{
                onScroll: (event) => loadMoreOptions(event)
            }}
            className="w-full"
            loading={loading}
            multiple={props?.multiple}
            limitTags={props?.limitTags}
            options={options}
            onChange={props?.onChange}
            value={props?.value}
            disabled={props?.disabled}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={props?.label}
                    error={props?.errors}
                    helperText={props?.helperText}
                    InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                            <React.Fragment>
                                {loading ? (
                                    <CircularProgress color="inherit" size={20} />
                                ) : null}
                                {params.InputProps.endAdornment}
                            </React.Fragment>
                        )
                    }}
                />
            )}
        />
    )
}

export default DropdownPagination