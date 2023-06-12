import FusePageCarded from '@fuse/core/FusePageCarded';
import withReducer from 'app/store/withReducer';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
// import reducer from '../store';
import ProductsHeader from '../../e-commerce/products/ProductsHeader';
import ProductsTable from '../../e-commerce/products/ProductsTable';
import reducer from '../../e-commerce/store';
// import ProductsHeader from './ProductsHeader';
// import ProductsTable from './ProductsTable';

function Products() {
  const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

  return (
    <FusePageCarded
      header={<ProductsHeader />}
      content={<ProductsTable />}
      scroll={isMobile ? 'normal' : 'content'}
    />
  );
}

export default withReducer('eCommerceApp', reducer)(Products);
