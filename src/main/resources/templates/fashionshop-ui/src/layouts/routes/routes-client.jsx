import React, { Suspense } from 'react';
import { Box, CircularProgress, Stack } from '@mui/material';

// Lazy load components to reduce initial bundle
const Home = React.lazy(() => import('layouts/client/home'));
const Shop = React.lazy(() => import('layouts/client/shop'));
const Blog = React.lazy(() => import('layouts/client/blog'));
const Contact = React.lazy(() => import('layouts/client/contact'));
const About = React.lazy(() => import('layouts/client/about'));
const ProductDetail = React.lazy(() => import('layouts/client/shop/detail'));
const SignIn = React.lazy(() => import('layouts/admin/authentication/sign-in'));
const SignUp = React.lazy(() => import('layouts/admin/authentication/sign-up'));
const CartPage = React.lazy(() => import('layouts/client/card'));
const Order = React.lazy(() => import('layouts/client/order'));
const OutletSales = React.lazy(() => import('layouts/client/outlet-sales'));
const PaymentResultPage = React.lazy(() => import('layouts/client/order/PaymentResultPage'));
const ThankYouPage = React.lazy(() => import('layouts/client/order/ThankYouPage'));
const OrderLookup = React.lazy(() => import('layouts/admin/OrderLookup/OrderLookup'));
const ProfileLayout = React.lazy(() => import('layouts/client/userDetail/sidebarUser'));

// Fallback loading component
const LoadingFallback = () => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
    <Stack alignItems="center" spacing={2}>
      <CircularProgress />
    </Stack>
  </Box>
);

// Wrapper for Suspense
const withSuspense = (Component) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);
const routesClient = [
    {
        name: "Trang chủ",
        key: "home",
        route: "/home",
        component: withSuspense(Home),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Profle",
        key: "profile",
        route: "/profile",
        component: withSuspense(ProfileLayout),
        noCollapse: true,
        hidden: false,
    },
     {
        name: "Giỏ hàng",
        key: "card",
        route: "/card",
        component: withSuspense(CartPage),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Cửa hàng",
        key: "shop",
        route: "/shop",
        component: withSuspense(Shop),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Đơn hàng",
        key: "order",
        route: "/order",
        component: withSuspense(Order),
        noCollapse: true,
        hidden: true,
    },
    {
        name: "Blog",
        key: "blog",
        route: "/blog",
        component: withSuspense(Blog),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Contact",
        key: "contact",
        route: "/contact",
        component: withSuspense(Contact),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Giới thiệu",
        key: "about",
        route: "/about",
        component: withSuspense(About),
        noCollapse: true,
        hidden: false,
    },
    {
        name: "Outlet Sales",
        key: "outlet-sales",
        route: "/outlet-sales",
        component: withSuspense(OutletSales),
        noCollapse: true,
        hidden: false,
    },
     {
        name: "Tra Cứu Đơn Hàng",
        key: "order-lookup",
        route: "/tra-cuu-don-hang",
        component: <OrderLookup />,
        noCollapse: true,
        hidden: false, // Để `false` nếu bạn muốn hiển thị trên thanh điều hướng
    },
    {
        name: "Chi tiết sản phẩm",
        key: "product-detail",
        route: "/shop/detail/:id",
        component: <ProductDetail />,
        noCollapse: true,
        hidden: true,
    },
    {
        name: "Kết quả thanh toán",
        key: "payment-result",
        route: "/payment-result",
        component: <PaymentResultPage />, // THÊM DÒNG NÀY
        noCollapse: true,
        hidden: true,
    },
     {
        name: "Trang Cảm Ơn",
        key: "thank-you",
        route: "/thank-you",
        component: <ThankYouPage />,
        noCollapse: true,
        hidden: true, // Ẩn khỏi menu điều hướng
    },
    {
        name: "Đăng nhập",
        key: "sign-in",
        route: "/authentication/sign-in",
        component: <SignIn />,
        noCollapse: true,
        hidden: true,
    },
    {
      type: "collapse",
      name: "Sign Up",
      key: "sign-up",
      route: "/authentication/sign-up",
      component: <SignUp />,
      noCollapse: true,
        hidden: true,
    },
];

export default routesClient;