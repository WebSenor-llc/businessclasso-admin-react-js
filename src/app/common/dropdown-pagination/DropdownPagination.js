import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";

function DropdownPagination(props) {
    const { user } = store.getState()
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(0)
    const [options, setOptions] = useState([]);
    const [loading, setLoading] = useState(false)
    const [searchQuery, setSearchQuery] = useState('');

    const getOptions = () => {
        setLoading(true)
        let query = `?page=${page}&`
        if (props?.serviceCategory) {
            query += 'item_type=Service'
        } else if (props?.productCategory) {
            query += 'item_type=Product'
        } else if (props?.resource == 'get-all-expenses') {
            query += `item_type=${props?.item_type}&store_id=${user?.data?.selected_store?.id}`
        } else if (props?.resource == 'product') {
            query += `store_id=${user?.data?.selected_store?.id}&item_type=${props?.item_type}`
        } else if (props?.resource == "tax" || props?.resource == 'supplier' || props?.resource == "unit" || props?.resource == "category") {
            query += `store_id=${user?.data?.selected_store?.id}`
        }
        apiService.getDropdownDataWithPagination(props?.resource + query, searchQuery)
            .then(res => {
                if (res?.code == 200 || res?.status == 200) {
                    setTotalPage(res?.data?.last_page)
                    const temp = []
                    res?.data?.data?.map(item => {
                        if (props?.resource == 'products') {
                            temp.push({ id: item?.id, label: item?.name, price: item?.price, selling_price: item?.selling_price, tax: item?.tax, stock: item?.product_stock?.total_qty || 0, purchase_item_id: item?.purchase_item_id, hsn_code: item?.hsn_code || '', barcode_no: item?.master_product?.barcode_no, product_master: item?.master_product, unit: item?.unit })
                        } else if (props?.resource == 'master-printing') {
                            temp.push({ id: item?.id, label: item?.title })
                        } else if (props?.resource == 'get-all-expenses') {
                            temp.push({ id: item?.id, label: item?.expense_name })
                        } else if (props?.resource?.includes('tax')) {
                            const label = `${item?.title} (${item?.slab}%)`
                            temp.push({ id: item?.slab, label })
                        } else {
                            temp.push({ id: item?.id, label: item?.name })
                        }
                    })
                    setOptions(temp)
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false))
    };

    useEffect(() => {
        getOptions();
    }, [page]);

    useEffect(() => {
        if (props?.isRefresh) {
            getOptions()
            props?.resetRefresh(false)
        }
    }, [props?.isRefresh])

    const loadMoreOptions = (event) => {
        const listboxNode = event.currentTarget;
        if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
            if (page < totalPage) {
                setPage(page + 1)
            }
        }
    }

    useEffect(() => {
        if(searchQuery){
            let timer;
        const delay = 1000
        timer = setTimeout(() => {
            getOptions()
        }, delay)
        return () => {
            clearTimeout(timer)
        }
    }
    }, [searchQuery])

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
            readOnly={props?.readOnly}
            onInputChange={(event, searchText) => {
                if (props?.onSearch) {
                    props?.onSearch(searchText)
                    setSearchQuery(searchText)
                }
                if (props?.onInputChange) {
                    props?.onInputChange(searchText)
                }
            }}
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