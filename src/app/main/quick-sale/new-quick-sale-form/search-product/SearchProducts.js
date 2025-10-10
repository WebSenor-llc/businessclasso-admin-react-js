import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Autocomplete,
  TextField,
  Typography,
  Button,
  CircularProgress,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Checkbox,
} from "@mui/material";
import * as yup from "yup";
import apiService from "src/app/services/apiService/apiService";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import store from "app/store/index";
import calculateTotalSellPrice from "src/utils/calculateTotalSellPrice";
import {
  calculateExclusivePrice,
  reverseCalculate,
} from "src/utils/calculateGSTPrice";
import commonUtils from "src/utils/commonUtils";
import AppConfig from "src/utils/appConfig";

const schema = yup.object().shape({
  itemType: yup.string(),
  isTaxRequired: yup.boolean(),
  product: yup.object({
    label: yup.string().required("Please select product."),
  }),
  qty: yup
    .number()
    .required("Quantity is required.")
    .typeError("Quantity is required.")
    .min(1, "Quantity should not be in negative."),
  price: yup
    .number()
    .required("Selling price is required.")
    .typeError("Selling price is required.")
    .positive("Selling price must be positive."),
  tax: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .test("tax-validation", function (value) {
      const { isTaxRequired } = this.parent;

      if (!isTaxRequired) {
        return true;
      }

      if (value === null || value === undefined) {
        return this.createError({ message: "Tax is required." });
      }

      if (value < 1) {
        return this.createError({ message: "Tax can not be less than 1." });
      }

      if (value > 100) {
        return this.createError({
          message: "Tax can not be greater than 100.",
        });
      }

      return true;
    }),
  unit: yup.object().when("isUnitRequired", {
    is: true,
    then: () =>
      yup.object({
        label: yup.string().required("Please select unit."),
      }),
  }),
  cashback: yup
    .number()
    .nullable()
    .transform((value, orignalValue) => (orignalValue === "" ? null : value))
    .when("cashback_type", {
      is: "Percent",
      then: () =>
        yup
          .number()
          .nullable()
          .transform((value, orignalValue) =>
            orignalValue === "" ? null : value
          )
          .max(100, "Cashback must not be greater than 100."),
    })
    .positive("Cashback must be positive")
    .test(
      "fixCashbackAmount",
      "Cashback amount must not be greater than selling price.",
      function (value) {
        const selling_price = this.parent.price;
        if (value !== null && selling_price !== null && value > selling_price) {
          return this.createError({
            message: "Cashback amount cannot be greater than selling price.",
          });
        }
        return true;
      }
    ),
  subscriptionDays: yup
    .number()
    .nullable()
    .transform((value, orignalValue) => (orignalValue === "" ? null : value))
    .test(
      "subscriptionDays",
      "Subscription days must be greater than 1.",
      function (value) {
        if (this.parent.isSubscription && this.parent.itemType === "Service") {
          return value !== null && value > 1;
        }
        return true;
      }
    ),
});

function SearchProducts({
  t,
  itemType,
  subType,
  products,
  setProducts,
  setPrevValue,
  prevErrors,
  isTaxRequired,
}) {
  const { user } = store.getState();
  const [productOptions, setProductOptions] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [isProductAdding, setIsProductAdding] = useState(false);
  const [debounceTimer, setDebounceTimer] = useState(null);
  const [unitSuggestion, setUnitSuggestion] = useState("");
  const [units, setUnits] = useState([]);
  const [unitCreating, setUnitCreating] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);

  const {
    handleSubmit,
    control,
    watch,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      product: { id: "", label: "" },
      unit: { id: "", label: "" },
      tax_type: "inclusive",
      cashback_type: "Fixed",
      isUnitRequired: true,
      isSubscription: false,
      subscriptionDays: "",
    },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (itemType == "Product") {
      setValue("isUnitRequired", true);
    } else {
      setValue("isUnitRequired", false);
    }
    setValue("itemType", itemType);
    getUnits();
  }, [itemType]);

  useEffect(() => {
    if (isRefresh) {
      getUnits();
      setIsRefresh(false);
    }
  }, [isRefresh]);

  useEffect(() => {
    reset();
    setValue("isTaxRequired", isTaxRequired);
  }, [isTaxRequired]);

  const getUnits = async () => {
    try {
      const response = await apiService.getUnitsStoreId(
        user?.data?.selected_store?.id
      );
      if (response?.code == 200) {
        const temp =
          response?.data?.map((el) => ({
            id: el?.id,
            label: el?.name,
          })) || [];
        setUnits(temp);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSuggestUnit = async () => {
    setUnitCreating(true);
    try {
      const payload = new FormData();
      payload.append(`unit[0][name]`, unitSuggestion);
      payload.append("store_id", user?.data?.selected_store?.id);
      const response = await apiService.createUnits(payload);
      if (response?.data?.code == 200) {
        setIsRefresh(true);
        setUnitSuggestion("");
        setValue("unit", {
          id: response?.data?.data?.id,
          label: unitSuggestion,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUnitCreating(false);
    }
  };

  function bifurcateOptionsWithSerial(productArr) {
    const tempOptions = [];

    productArr?.forEach((element) => {
      if (
        element?.item_type === "Product" &&
        element?.purchase_item?.length > 0
      ) {
        const purchaseItemsWithSerial = element.purchase_item.filter(
          (item) => item?.common_identifier
        );

        const purchaseItemsWithoutSerial = element.purchase_item.filter(
          (item) => !item?.common_identifier
        );

        const singleItem = element.purchase_item[0];

        if (
          element.purchase_item.length === 1 &&
          productArr.length === 1 &&
          singleItem?.common_identifier &&
          singleItem?.qty > 0
        ) {
          // Directly select the only item with serial
          handleSelectProduct({
            id: element.id,
            label: `${element.label} - IMEI/Serial: ${singleItem.common_identifier}`,
            purchase_item: element.purchase_item,
            barcode_no: element.barcode_no,
            name: element.label,
            stock: singleItem.qty,
            imei: singleItem.common_identifier,
            item_type: element.item_type,
            isTaxEditable: element.isTaxEditable,
            unit: element.unit,
            purchase_item_id: singleItem.id,
          });
          return; // Don't push to tempOptions in this case
        }

        if (purchaseItemsWithSerial.length > 0) {
          purchaseItemsWithSerial.forEach((item) => {
            if (item?.qty > 0) {
              tempOptions.push({
                id: element.id,
                label: `${element.label} - IMEI/Serial: ${item.common_identifier}`,
                purchase_item: element.purchase_item,
                barcode_no: element.barcode_no,
                name: element.label,
                stock: item.qty,
                imei: item.common_identifier,
                item_type: element.item_type,
                isTaxEditable: element.isTaxEditable,
                unit: element.unit,
                purchase_item_id: item.id,
              });
            }
          });
        }

        if (purchaseItemsWithoutSerial.length > 0) {
          const totalQtyWithoutSerial = purchaseItemsWithoutSerial.reduce(
            (acc, item) => acc + Number(item.qty || 0),
            0
          );
          const lastPurchase =
            purchaseItemsWithoutSerial[purchaseItemsWithoutSerial.length - 1];

          const productToAdd = {
            id: element.id,
            label: `${element.label} - ${t(
              "INSTOCK"
            )}: ${totalQtyWithoutSerial}`,
            name: element.label,
            purchase_item: element.purchase_item,
            barcode_no: element.barcode_no,
            stock: totalQtyWithoutSerial,
            imei: "",
            item_type: element.item_type,
            is_group: true,
            purchase_item_id: lastPurchase?.id,
            isTaxEditable: element.isTaxEditable,
            unit: element.unit,
          };

          if (element.purchase_item.length === 1 && productArr.length === 1) {
            handleSelectProduct(productToAdd);
          } else {
            tempOptions.push(productToAdd);
          }
        }
      } else {
        // Services or non-product items
        const productToAdd = {
          id: element.id,
          label: element.label,
          name: element.label,
          barcode_no: element.master_product?.barcode_no || element.barcode_no,
          qty: 1,
          purchase_item: element.purchase_item,
          item_type: element.item_type,
          price: element.price,
          tax: element.tax,
          tax_type: element.tax_type,
          cashback_amount: element.cashback_amount,
          cashback_type: element.cashback_type,
          unit: element.unit,
        };

        tempOptions.push(productToAdd);
      }
    });

    setProductOptions(tempOptions);
  }

  function searchProducts(searchText) {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    const timer = setTimeout(() => {
      if (!searchText) {
        setProductOptions([]);
        setProductLoading(false);
        return;
      }

      const searchQuery =
        subType === "IMEI"
          ? apiService.getProductsByStore
          : apiService.searchMasterProduct;

      searchQuery(
        user?.data?.selected_store?.id,
        searchText,
        subType === "IMEI" ? "imei" : itemType
      )
        .then((res) => {
          if (res?.code == 200) {
            const products =
              subType === "IMEI" ? res?.data?.products : res?.data;

            if (products?.length > 0) {
              const tempProducts = [];

              products?.map((product) => {
                let purchaseItems = [];
                let lastPurchase = null;
                let stock = 0;

                if (subType === "IMEI") {
                  purchaseItems = product?.purchase_item || [];
                  lastPurchase = purchaseItems[purchaseItems.length - 1];
                  stock = Number(lastPurchase?.current_stock || 0);
                } else {
                  const storeProduct = product?.store_product?.[0];
                  purchaseItems = storeProduct?.purchase_item_all || [];
                  lastPurchase = purchaseItems[purchaseItems.length - 1];
                  stock = Number(storeProduct?.total_qty || 0);
                }

                const lastService =
                  product?.store_product?.[product?.store_product?.length - 1];

                tempProducts.push({
                  id:
                    product?.type === "Product"
                      ? lastPurchase?.product_id
                      : product?.id,
                  label: product?.name,
                  barcode_no: product?.barcode_no,
                  qty: 1,
                  tax: lastPurchase?.tax || 0,
                  isTaxEditable: !lastPurchase?.tax,
                  purchase_item: purchaseItems,
                  purchase_item_id: lastPurchase?.id,
                  cashback: lastPurchase?.fix_cashback_amount,
                  cashback_type: lastPurchase?.cashback_type,
                  stock: stock,
                  unit: {
                    id: lastPurchase?.unit_data?.id || product?.unit?.id,
                    label: lastPurchase?.unit_data?.name || product?.unit?.name,
                  },
                  item_type: product?.type,
                  tax_type: lastPurchase?.tax_type,
                  ...(product?.type === "Service" && {
                    price: lastService?.price,
                    tax: lastService?.tax_value || 0,
                    tax_type: lastService?.tax_type || 0,
                    cashback_type: lastService?.cashback_type,
                    cashback_amount: lastService?.cashback_value || 0,
                  }),
                });
              });

              bifurcateOptionsWithSerial(tempProducts);
            } else {
              setProductOptions([]);
              setValue("product", { id: "", label: searchText });
            }
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setProductLoading(false));
    }, 1000);

    setDebounceTimer(timer);
  }

  function handleSelectProduct(data) {
    const temp = [...products];
    if (data?.purchase_item?.length) {
      const existingProductIndex = products?.findIndex(
        (item) => item?.purchase_item_id == data?.purchase_item_id
      );
      const last_purchase =
        data?.purchase_item?.[data?.purchase_item?.length - 1];
      const taxValue = last_purchase?.sell_tax_value || 0;
      const totalAmountWithTax =
        parseFloat(last_purchase?.selling_price) + parseFloat(taxValue);
      const purchase_price = calculateTotalSellPrice(
        parseFloat(last_purchase?.per_product_price),
        last_purchase?.tax,
        last_purchase?.tax_type
      );

      let selling_price = last_purchase?.selling_price;
      if (last_purchase?.tax_type == "inclusive") {
        selling_price =
          parseFloat(last_purchase?.selling_price) + parseFloat(taxValue);
      }

      if (existingProductIndex != -1 && data?.is_group) {
        const updatedProducts = [...products];
        const productToUpdate = updatedProducts[existingProductIndex];
        productToUpdate.qty += 1;
        productToUpdate.amount = selling_price * productToUpdate.qty;

        let total = 0;
        temp?.map((item) => (total += parseFloat(item?.amount)));
        setProducts(temp);
        setPrevValue("products", temp);
        setPrevValue("sale_total", parseFloat(total)?.toFixed(2));
        setPrevValue("payable_amount", parseFloat(total)?.toFixed(2));
        setProductOptions([]);
        reset();
      } else {
        const isSerialExist = products?.find((el) => el?.imei == data?.imei);
        if (isSerialExist?.imei && isSerialExist?.imei == data?.imei) {
          alert("Product is already added with this IMEI/Serial number.");
        } else {
          temp.push({
            product: { id: data?.id, label: data?.name },
            barcode_no: data?.barcode_no,
            price: selling_price?.toFixed(2),
            per_unit_selling_price: last_purchase?.selling_price,
            purchase_price: purchase_price?.toFixed(2),
            per_unit_purchase_price: last_purchase?.per_product_price,
            profit:
              last_purchase?.selling_price - last_purchase?.per_product_price,
            qty: 1,
            amount:
              last_purchase?.tax_type == "inclusive"
                ? selling_price?.toFixed(2)
                : totalAmountWithTax,
            cashback_type: last_purchase?.cashback_type,
            cashback:
              last_purchase?.fix_cashback_amount != 0
                ? last_purchase?.fix_cashback_amount
                : "",
            tax: last_purchase?.tax || 0,
            tax_type: last_purchase?.tax_type,
            tax_value: taxValue,
            isTaxEditable: last_purchase?.tax ? false : true,
            unit: { id: data?.unit?.id || "", label: data?.unit?.label || "" },
            item_type: data?.item_type,
            imei: data?.imei || "",
            purchase_item_id: data?.purchase_item_id,
          });
          let total = 0;
          temp?.map((item) => (total += parseFloat(item?.amount)));
          setProducts(temp);
          setPrevValue("products", temp);
          setPrevValue("sale_total", parseFloat(total)?.toFixed(2));
          setPrevValue("payable_amount", parseFloat(total)?.toFixed(2));
          setProductOptions([]);
        }
        reset();
      }
    } else {
      const taxAmnt = (Number(data?.price) * Number(data?.tax || 0)) / 100;
      const total = taxAmnt + Number(data?.price);

      setValue("qty", 1);
      setValue("tax", data?.tax);
      setValue("tax_type", data?.tax_type);
      setValue("amount", parseFloat(total || 0).toFixed(2));
      setValue("price", parseFloat(data?.price || 0).toFixed(2));
      setValue("cashback_type", data?.cashback_type);
      setValue("unit", {
        id: data?.unit?.id || "",
        label: data?.unit?.name || "",
      });
      setValue("barcode_no", data?.barcode_no || "");
      setValue(
        "cashback",
        data?.cashback_amount
          ? parseFloat(data?.cashback_amount).toFixed(2)
          : ""
      );
      return;
    }
  }

  function handleAmountCalculate() {
    const qty = Number(getValues("qty"));
    let price = parseFloat(getValues("price"));
    const tax = parseFloat(getValues("tax")) || 0;
    const tax_type = getValues("tax_type");

    let total = 0;
    let tax_value = 0;

    if (tax_type == "inclusive") {
      const inclusivePrice = reverseCalculate(price, tax);
      setValue("per_unit_selling_price", inclusivePrice);
      tax_value = (inclusivePrice * tax) / 100;
      total = price * qty;
    } else {
      const exclusivePrice = calculateExclusivePrice(price, tax);
      setValue("per_unit_selling_price", price);
      tax_value = (price * tax) / 100;
      total = exclusivePrice * qty;
    }

    setValue("amount", parseFloat(total)?.toFixed(2));
    setValue("tax_value", parseFloat(tax_value)?.toFixed(2) || 0);
  }

  function handleCreateUnit(response, data) {
    const _payload = new FormData();
    _payload.append("store_id", user?.data?.selected_store?.id);
    _payload.append("unit[0][name]", data?.unit?.label);
    _payload.append("unit[0][short_name]", data?.unit?.label);
    _payload.append(`unit[0][status]`, "Active");
    apiService
      .createUnits(_payload)
      .then((res) => {
        if (res?.data?.code == 200) {
          const newObj = {
            ...data,
            unit: { id: res?.data?.data?.id, label: res?.data?.data?.name },
          };
          updateProductWithUnit(response, newObj);
        }
      })
      .catch((error) => {
        console.log(error);
        setIsProductAdding(false);
      });
  }

  function updateProductWithUnit(response, data) {
    const _payload = new FormData();
    _payload.append("product_id", response?.id);
    _payload.append("unit_id", data?.unit?.id);
    apiService
      .productUnitUpdate(_payload)
      .then((res) => {
        if (res?.code == 200) {
          let tempProducts = [...products];
          let foundIndex = tempProducts?.findIndex(
            (product) => product?.product?.id == response?.id
          );
          if (foundIndex !== -1) {
            // Product with same ID found, update quantity and amount
            tempProducts[foundIndex].qty += data?.qty;
            // tempProducts[foundIndex].amount = tempProducts?.[foundIndex]?.qty * tempProducts?.[foundIndex]?.price;
            tempProducts[foundIndex].amount =
              tempProducts?.[foundIndex]?.qty *
              tempProducts?.[foundIndex]?.per_unit_selling_price;
            tempProducts[foundIndex].item_type = itemType;
          } else {
            // Product not found, add it to the list
            tempProducts.push({
              ...data,
              per_unit_selling_price: data?.per_unit_selling_price,
              profit: 0,
              purchase_price: 0,
              item_type: itemType,
              product: {
                id: response?.id,
                label: data?.product?.label,
              },
              isTaxEditable: true,
            });
          }
          let total = 0;
          tempProducts?.map((product) => {
            total += parseFloat(product?.amount);
          });
          setPrevValue("sale_total", parseFloat(total)?.toFixed(2));
          setPrevValue("payable_amount", parseFloat(total)?.toFixed(2));
          setPrevValue("products", tempProducts);
          setProducts(tempProducts);
          setValue("product", { id: "", label: "" });
          setValue("qty", "");
          setValue("price", "");
          setValue("tax", "");
          setValue("cashback", "");
          setValue("unit", { id: "", label: "" });
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setIsProductAdding(false));
  }

  async function onSubmit(data) {
    if (itemType == "Product") {
      setIsProductAdding(true);
      const _payload = new FormData();
      _payload.append("type", itemType);
      _payload.append("name", data?.product?.label);
      _payload.append("store_id", user?.data?.selected_store?.id);
      if (data?.tax) {
        _payload.append("tax", data?.tax);
      }
      apiService
        .createProduct(_payload)
        .then((res) => {
          if (res?.code == 200) {
            if (data?.unit_id) {
              updateProductWithUnit(res?.data, data);
            } else {
              handleCreateUnit(res?.data, data);
            }
          }
        })
        .catch((error) => {
          console.log(error);
          setIsProductAdding(false);
        });
    } else {
      const existingProductIndex = products?.findIndex(
        (item) => item?.product?.id == data?.product?.id
      );

      const temp = [...products];
      let total = 0;

      if (existingProductIndex !== -1) {
        temp[existingProductIndex].qty =
          Number(temp[existingProductIndex].qty) + Number(data?.qty);
        temp[existingProductIndex].price = data?.price;
        temp[existingProductIndex].per_unit_selling_price = data?.price;
        temp[existingProductIndex].amount =
          temp[existingProductIndex].qty * data?.price;
      } else {
        const _payload = new FormData();
        _payload.append("type", itemType);
        _payload.append("name", data?.product?.label);
        _payload.append("store_id", user?.data?.selected_store?.id);
        if (data?.tax) {
          _payload.append("tax", data?.tax);
        }

        setIsProductAdding(true);
        try {
          const createdService = await apiService.createProduct(_payload);

          temp.push({
            ...data,
            product: {
              id: createdService?.data?.id,
              label: data?.product?.label,
            },
            item_type: "Service",
            per_unit_selling_price: data?.price,
            cashback_type: data?.cashback_type ?? "Fixed",
            expiry_date:
              data?.isSubscription && data?.subscriptionDays
                ? commonUtils.getSubscriptionDateByNumber(
                    data?.subscriptionDays
                  )
                : "",
          });
        } catch (error) {
          console.log(error);
        } finally {
          setIsProductAdding(false);
        }
      }

      temp.forEach((product) => (total += parseFloat(product?.amount)));

      setProducts(temp);
      setPrevValue("sale_total", parseFloat(total)?.toFixed(2));
      setPrevValue("payable_amount", parseFloat(total)?.toFixed(2));
      setPrevValue("products", temp);
      reset();
    }
  }

  return (
    <div className="grid gap-20 mt-10">
      <div className="flex gap-20">
        <div className="w-full">
          <Controller
            name="product"
            defaultValue=""
            control={control}
            render={({ field: { onChange, value } }) => (
              <Autocomplete
                freeSolo
                loading={productLoading}
                options={productOptions}
                onChange={(_, item) => {
                  onChange(item);
                  handleSelectProduct(item);
                }}
                value={value}
                onInputChange={(event, newInputValue) => {
                  if (event?.target.value === newInputValue) {
                    setProductLoading(true);
                    searchProducts(newInputValue);
                  }
                }}
                className="w-full"
                filterOptions={(option) => option}
                renderInput={(params) => (
                  <TextField
                    autoFocus
                    fullWidth
                    {...params}
                    label={
                      itemType == "Service"
                        ? t("SEARCHSERVICE")
                        : t("PRODUCTSCANBARCODE")
                    }
                    error={!!errors?.product?.label}
                    helperText={
                      errors?.product?.label
                        ? errors?.product?.label?.message
                        : null
                    }
                  />
                )}
              />
            )}
          />
          {itemType == "Service" && watch("product")?.label && (
            <Controller
              control={control}
              defaultValue={false}
              name="isSubscription"
              render={({ field }) => (
                <FormControlLabel
                  label={t("MANAGESUBSCRIPTION")}
                  control={<Checkbox {...field} />}
                  onChange={(e) => {
                    field.onChange(e);
                    setValue("isSubscription", e.target.checked);
                  }}
                />
              )}
            />
          )}
        </div>

        <div>
          <Button
            variant={
              products?.length == 0 && prevErrors?.products
                ? "outlined"
                : "contained"
            }
            color={
              products?.length == 0 && prevErrors?.products
                ? "error"
                : "secondary"
            }
            onClick={handleSubmit(onSubmit)}
            disabled={Boolean(isProductAdding)}
            startIcon={
              !isProductAdding && (
                <FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>
              )
            }
          >
            {isProductAdding ? (
              <CircularProgress color="inherit" size={20} />
            ) : (
              t("ADD")
            )}
          </Button>
          {prevErrors?.products?.message && (
            <Typography className="mt-2 text-sm text-red-600">
              {" "}
              {prevErrors?.products?.message}{" "}
            </Typography>
          )}
        </div>
      </div>

      {watch("product")?.label && (
        <div className="grid md:grid-cols-6 gap-20">
          <Controller
            name="price"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t("SELLINGPRICE")}
                type="number"
                variant="outlined"
                onChange={(e) => {
                  field.onChange(e);
                  handleAmountCalculate();
                }}
                error={errors?.price?.message || ""}
                helperText={errors?.price?.message || ""}
              />
            )}
          />
          <Controller
            name="qty"
            defaultValue=""
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={t("QUANTITY")}
                type="number"
                variant="outlined"
                onChange={(e) => {
                  field.onChange(e);
                  handleAmountCalculate();
                }}
                error={errors?.qty?.message || ""}
                helperText={errors?.qty?.message || ""}
              />
            )}
          />
              <div>
                <Controller
                  name="tax"
                  defaultValue=""
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t("TAXPERCENT")}
                      type="number"
                      variant="outlined"
                      onChange={(e) => {
                        field.onChange(e);
                        handleAmountCalculate();
                      }}
                      error={errors?.tax?.message || ""}
                      helperText={errors?.tax?.message || ""}
                    />
                  )}
                />

                <FormControl>
                  <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    defaultValue="inclusive"
                    value={watch("tax_type")}
                    onChange={(e) => {
                      setValue("tax_type", e.target.value);
                      handleAmountCalculate();
                    }}
                  >
                    <FormControlLabel
                      value="inclusive"
                      control={<Radio />}
                      label={
                        <Typography className="text-sm">
                          {" "}
                          {t("INCLUSIVE")}{" "}
                        </Typography>
                      }
                    />
                    <FormControlLabel
                      value="exclusive"
                      control={<Radio />}
                      label={
                        <Typography className="text-sm">
                          {" "}
                          {t("EXCLUSIVE")}{" "}
                        </Typography>
                      }
                    />
                  </RadioGroup>
                </FormControl>
              </div>

          {itemType == "Product" && (
            <Controller
              name="unit"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  value={value}
                  disablePortal
                  options={units}
                  inputValue={unitSuggestion}
                  onChange={(_, val) => onChange(val)}
                  onInputChange={(_, value) => setUnitSuggestion(value)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("UNIT")}
                      error={errors?.unit?.label?.message || ""}
                      helperText={errors?.unit?.label?.message || ""}
                    />
                  )}
                  noOptionsText={
                    <Button
                      size="small"
                      color="secondary"
                      disabled={unitCreating}
                      onClick={() =>
                        unitSuggestion ? handleSuggestUnit() : ""
                      }
                    >
                      {unitCreating ? "Please wait" : "Create"}
                    </Button>
                  }
                />
              )}
            />
          )}

          {itemType == "Service" && watch("isSubscription") && (
            <Controller
              defaultValue=""
              control={control}
              name="subscriptionDays"
              render={({ field }) => (
                <TextField
                  {...field}
                  type="number"
                  label={t("SUBSCRIPTIONDAYS")}
                  onWheel={(e) => e.target.blur()}
                  InputProps={{
                    inputProps: {
                      min: 1,
                      onKeyDown: (e) => {
                        if (
                          e.key === "e" ||
                          e.key === "E" ||
                          e.key === "-" ||
                          e.key === "_" ||
                          e.key === "."
                        ) {
                          e.preventDefault();
                        }
                      },
                    },
                  }}
                  error={errors?.subscriptionDays?.message || ""}
                  helperText={errors?.subscriptionDays?.message || ""}
                />
              )}
            />
          )}

          <div>
            <Controller
              name="cashback"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={
                    !watch("cashback_type") ||
                    watch("cashback_type") === "Fixed"
                      ? t("FIXEDCASHBACKINAMOUNT")
                      : t("FIXCASHBACKINPERCENT")
                  }
                  type="number"
                  variant="outlined"
                  className="w-full"
                  disabled={user?.data?.selected_store?.able_to_cashback}
                  error={errors?.cashback?.message || ""}
                  helperText={errors?.cashback?.message || ""}
                />
              )}
            />
            {!user?.data?.selected_store?.able_to_cashback && (
              <FormControl>
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                  defaultValue="Fixed"
                  onChange={(e) => {
                    setValue("cashback", "");
                    setValue("cashback_type", e.target.value);
                  }}
                >
                  <FormControlLabel
                    value="Fixed"
                    control={<Radio />}
                    label={
                      <Typography className="text-sm">
                        {" "}
                        {t("AMOUNT")}{" "}
                      </Typography>
                    }
                  />
                  <FormControlLabel
                    value="Percent"
                    control={<Radio />}
                    label={
                      <Typography className="text-sm">
                        {" "}
                        {t("INPERCENT")}{" "}
                      </Typography>
                    }
                  />
                </RadioGroup>
              </FormControl>
            )}
          </div>
          <div>
            <Controller
              name="amount"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={t("SUBTOTAL")}
                  type="number"
                  variant="outlined"
                  InputProps={{ readOnly: true }}
                  error={errors?.amount?.message || ""}
                  helperText={errors?.amount?.message || ""}
                />
              )}
            />
          </div>
        </div>
      )}

      {watch("product")?.label &&
        user?.data?.selected_store?.able_to_cashback && (
          <div>
            <Typography className="text-red-600 text-sm">
              * {t("GENERATECASHBACKMSG1")}
            </Typography>
            <Typography className="mt-5 text-red-600 text-sm">
              * {t("GENERATECASHBACKMSG2")}
            </Typography>
          </div>
        )}
    </div>
  );
}

export default SearchProducts;
