import { makeStyles } from '@mui/styles';
import { Checkbox, FormControl, FormControlLabel, FormGroup, MenuItem, Typography } from '@mui/material';

const useStyles = makeStyles(theme => ({
    root: {
        display: 'flex'
    },
    formControl: {
        wordBreak: 'break-word',
        marginTop: theme.spacing(1)
    }
}));

function Checkboxes(props) {
    const classes = useStyles();
    const { form, setForm } = props
    const allPermissionsSelected = props?.permissions?.every(permission => form?.permission?.includes(permission?.name));

    function handlePermissionChange(checked, permission) {
        if (checked) {
            setForm(prevForm => ({
                ...prevForm,
                permission: [...prevForm?.permission, permission]
            }))
        } else {
            setForm(prevForm => ({
                ...prevForm,
                permission: prevForm?.permission?.filter(name => name != permission)
            }))
        }
    }

    function handleSelectAll() {
        const { permissions } = props;
        const titlePermissions = permissions?.map(permission => permission?.name)

        if (allPermissionsSelected) {
            setForm(prevForm => ({
                ...prevForm,
                permission: prevForm.permission.filter(name => !titlePermissions.includes(name))
            }));
        } else {
            setForm(prevForm => ({
                ...prevForm,
                permission: [...new Set([...prevForm.permission, ...titlePermissions])]
            }));
        }
    }

    return (
        <div key={props?.key} className={classes.root}>
            <div className="grid w-full grid-cols-1 p-10 mt-16 shadow-1" style={{ height: 'fit-content' }}>
                <FormControl component="fieldset" className={classes.formControl}>
                    <FormGroup className="flex flex-row ">
                        <Typography className="pt-10 font-light text-14">
                            {props?.title}
                        </Typography>
                        <FormControlLabel
                            className="mx-10"
                            control={
                                <Checkbox
                                    checked={allPermissionsSelected}
                                    onChange={() => handleSelectAll()}
                                />
                            }
                            label={"Select All"}
                        />
                    </FormGroup>
                </FormControl>

                <div className="grid grid-cols-1 gap-9 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2">
                    {props?.permissions?.map((permission, key) => {
                        return (
                            <MenuItem
                                key={key}
                                value={permission?.name}
                            >
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={form?.permission?.includes(permission?.name)}
                                            onChange={(e) => {
                                                handlePermissionChange(e.target.checked, permission?.name)
                                            }}
                                        />
                                    }
                                    label={permission?.name}
                                />
                            </MenuItem>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Checkboxes