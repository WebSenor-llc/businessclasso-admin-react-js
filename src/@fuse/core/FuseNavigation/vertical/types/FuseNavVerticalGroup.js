import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import { alpha, styled } from '@mui/material/styles';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useMemo } from 'react';
import ListItem from '@mui/material/ListItem';
import { ListItemText } from '@mui/material';
import FuseNavItem from '../../FuseNavItem';
import { useSelector } from 'react-redux';
import FuseUtils from '@fuse/utils/FuseUtils';

const Root = styled(ListItem)(({ theme, itempadding, ...props }) => ({
  minminHeight: 44,
  width: '100%',
  borderRadius: '6px',
  margin: '28px 0 0 0',
  paddingRight: 16,
  paddingLeft: props.itempadding > 80 ? 80 : props.itempadding,
  paddingTop: 10,
  paddingBottom: 10,
  color: alpha(theme.palette.text.primary, 0.7),
  fontWeight: 600,
  letterSpacing: '0.025em',
}));

function FuseNavVerticalGroup(props) {
  const { item, nestedLevel, onItemClick } = props;

  const itempadding = nestedLevel > 0 ? 38 + nestedLevel * 16 : 16;

  const userRole = useSelector(({ auth }) => auth.user.role);
  const Permissions = useSelector(({ auth }) => auth.permissions)
  const _allPermissions = []
  
  if (typeof Permissions !== 'undefined') {
    Permissions.forEach(element => {
      _allPermissions.push(element.name)
    })
  }
  const hasPermission = useMemo(() => FuseUtils.hasPermission(item?.auth, userRole), [item?.auth, userRole])

  if (!hasPermission) {
    return null
  }

  return useMemo(
    () => (
      <>
        <Root
          component={item.url ? NavLinkAdapter : 'li'}
          itempadding={itempadding}
          className={clsx(
            'fuse-list-subheader flex items-center  py-10',
            !item.url && 'cursor-default'
          )}
          onClick={() => onItemClick && onItemClick(item)}
          to={item.url}
          end={item.end}
          role="button"
          sx={item.sx}
          disabled={item.disabled}
        >
          <ListItemText
            className="fuse-list-subheader-text text-title"
            sx={{
              margin: 0,
              '& > .MuiListItemText-primary': {
                fontSize: 12,
                // color:'red',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '.05em',
                lineHeight: '20px',
              },

              '& > .MuiListItemText-secondary': {
                fontSize: 11,
                color: 'text.disabled',
                letterSpacing: '.06px',
                fontWeight: 500,
                lineHeight: '1.5',
              },
            }}
            primary={item.title}
            secondary={item.subtitle}
          />
        </Root>

        {item.children && (
          <React.Fragment>
            {item.children.map((_item) => {
              let _childrens = []
              let hasPermissionToMainNav = ''
              if (_allPermissions.length > 0) {
                _allPermissions.forEach(element => {
                  if (element === _item?.permission?.[0] || _item?.permission?.[0] === 'All') {
                    hasPermissionToMainNav = true
                  }
                })
              }

              if (typeof _item.children !== 'undefined' && _item.children.length > 0) {
                _childrens = _item.children
              }

              return (
                <React.Fragment key={_item.id}>
                  {typeof _item?.role !== 'undefined' && (
                    <React.Fragment>
                      {_item?.role?.map(role => {
                        if (role === userRole?.[0] || role == 'All') {
                          if (hasPermissionToMainNav && typeof _item?.permission !== 'undefined') {
                            return (
                              <FuseNavItem
                                key={_item.id}
                                type={`vertical-${_item.type}`}
                                item={_item}
                                nestedLevel={nestedLevel}
                                onItemClick={onItemClick}
                                children={_childrens}
                              />
                            )
                          }
                        }
                      })}
                    </React.Fragment>
                  )}
                </React.Fragment>
              )
            })}
          </React.Fragment>
        )}
      </>
    ),
    [item, itempadding, nestedLevel, onItemClick]
  );
}

FuseNavVerticalGroup.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string,
    children: PropTypes.array,
  }),
};

FuseNavVerticalGroup.defaultProps = {};

const NavVerticalGroup = FuseNavVerticalGroup;

export default NavVerticalGroup;
