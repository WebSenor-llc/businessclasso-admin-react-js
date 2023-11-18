import { useSelector } from 'react-redux';
import FuseSearch from '@fuse/core/FuseSearch';
import { selectFlatNavigation } from 'app/store/fuse/navigationSlice';

function NavigationSearch(props) {
  const { variant, className, permissions } = props;
  const navigation = useSelector(selectFlatNavigation);

  return <FuseSearch permissions={permissions} className={className} variant={variant} navigation={navigation} />;
}

export default NavigationSearch;
