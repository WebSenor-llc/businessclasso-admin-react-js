import { TextFieldFormsy } from "@fuse/core/formsy";
import FuseCheckBoxGroup from "@fuse/core/formsy/FuseCheckBoxGroup";
import FuseAnimate from "@fuse/core/FuseAnimate";
import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { useForm } from "@fuse/hooks";
import { Button, Icon, Typography, useTheme } from "@mui/material";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";

export default function RoleForm(props) {
  const [loading, setLoading] = useState(false);
  const [givenPermissions, setGivenPermission] = useState([]);
  const theme = useTheme();
  const { role_id } = useParams();
  const [allData, setAllData] = useState([]);
  const { form, handleChange, setForm } = useForm({
    name: "",
    title: "",
    permission: [],
  });
  const [errors, setErrors] = useState();
  const navigate = useNavigate();

  let newPermissions;
  const getRoleData = (id) => {
    setLoading(true);
    let tags = [];
    let tempArray = [];

    apiService.getRoleByID(id).then((res) => {
      if (res.status === 200) {
        setLoading(false);
        if (res.data[0]?.permissions?.length > 0) {
          res.data[0].permissions.forEach((element) => {
            tags.push(element);
            tempArray.push(element.name);
          });
        }
        setGivenPermission(tags);
        getPermission(tags);
        setForm({
          name: res.data[0]?.name,
          title: res.data[0]?.title,
          permission: tempArray,
        });
      }
    });
  };
  const [idArray, setIdArray] = useState([]);

  const [isChecked, setIsChecked] = useState();
  const [element, setElement] = useState([]);

  const getPermission = (data) => {
    setLoading(true);

    apiService.getAllPermission().then((res) => {
      if (res.code === 200) {
        setLoading(false);
        let pages = [];
        let temp = [];
        if (res.data.length > 0) {
          if (role_id) {
            res.data.map((element, key) => {
              let isCheckedArray = data.filter(
                (item) => item.permission_group_id === element.id
              );

              isCheckedArray.forEach((element) => {
                temp.push(element.name);
              });

              pages.push({
                ...element,
                isChecked:
                  isCheckedArray.length === 0
                    ? false
                    : isCheckedArray.length === element.permissions.length,
              });
            });
            setIdArray(temp);
            setElement(pages);
          } else {
            setElement(res.data);
          }
        }
      }
    });
  };

  function handleChipChange(value, name) {
    let newArray = [];
    value.forEach((element) => {
      newArray.push(element);
    });
    setForm({ ...form, [name]: newArray });
  }

  async function handleSubmit() {
    setLoading(true);
    let _form = new FormData();
    if (role_id) {
      _form.append("_method", "PUT");
    }

    for (const [key, value] of Object.entries(form)) {
      if (key === "permission") {
        value.forEach((element, key) => {
          if (element !== undefined || typeof element !== "undefined") {
            _form.append(`permissions[${key}]`, element);
          }
        });
      } else {
        _form.append(key, value !== null ? value : "");
      }
    }

    if (role_id) {
      await apiService
        .updateRoles(role_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate("/apps/role/list");
          }
        })
        .finally(() => setLoading(false));
    } else {
      await apiService
        .addRoles(_form)
        .then((res) => {
          if (res.code === 201) {
            navigate("/apps/role/list");
          } else {
            setErrors(res.errors);
          }
        })
        .finally(() => setLoading(false));
    }
  }

  const onhandleChange = (name) => {
    let permissionArray = [...form.permission];
    let _copidArray = [...permissionArray];
    if (name.length <= 1) {
      if (name[0] !== "") {
        if (_copidArray.includes(name[0]?.name)) {
          _copidArray.splice(_copidArray.indexOf(name[0]?.name), 1);
        } else {
          _copidArray.push(name[0]?.name);
        }
        permissionArray = _copidArray;
      } else {
        permissionArray = [];
      }
    } else {
      name.map((element) => {
        if (permissionArray.includes(element)) {
        } else {
          permissionArray.push(element);
        }
      });
    }
    setForm({ ...form, ["permission"]: permissionArray });
  };

  useEffect(() => {
    if (role_id) {
      // getPermission();
      getRoleData(role_id);
    } else {
      getPermission();
    }
  }, []);

  if (loading) {
    return <FuseLoading />;
  }
  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <div className="flex items-center justify-between flex-1 w-full space-y-8 sm:space-y-0 py-32 px-24 md:px-32">
          <div className="flex flex-col items-start max-w-full">
            <FuseAnimate animation="transition.slideRightIn" delay={300}>
              <Typography
                className="flex items-center normal-case sm:mb-12"
                role="button"
                color="inherit"
                component={Link}
                to={"/apps/role/list"}
              >
                <Icon className="text-20">
                  {theme.direction === "ltr" ? "arrow_back" : "arrow_forward"}
                </Icon>
                <span className="mx-4">Back To List</span>
              </Typography>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate font-medium text-16 sm:text-20">
                    {role_id ? "Update " : "Add "}Role
                  </Typography>
                </FuseAnimate>
              </div>
            </div>
          </div>

          <div>
            <Button
              className="whitespace-nowrap mx-4"
              variant="contained"
              color="secondary"
              disabled={!form.name || !form.title || !form.permission.length}
              onClick={handleSubmit}
              type="submit"
            >
              Save
            </Button>
          </div>
        </div>
      }
      content={
        <div className="w-full p-16 sm:p-24">
          <Formsy className="flex flex-col justify-center w-full">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 sm:grid-cols-2 md:grid-cols-2">
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                label="Name"
                type="text"
                name="name"
                serverError={errors?.name}
                value={form.name}
                onChange={handleChange}
                variant="outlined"
              />
              <TextFieldFormsy
                className="mx-4 mt-8 mb-16"
                label="Title"
                type="text"
                name="title"
                serverError={errors?.title}
                value={form.title}
                onChange={handleChange}
                variant="outlined"
              />
            </div>
            <div className="grid grid-cols-1 ">
              {element.length > 0 &&
                element.map((element, key) => {
                  return (
                    <FuseCheckBoxGroup
                      key={key}
                      title={element.name}
                      title_id={element.id}
                      subTitle={element.permissions}
                      isCheckedArray={element.isChecked}
                      givenPermissions={idArray}
                      caption={"(Select All )"}
                      onCheckBoxCheck={onhandleChange}
                    />
                  )
                })}
            </div>
          </Formsy>
        </div>
      }
    />
  );
}
