import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Layout from '../layouts/Layout';
import LayoutAdmin from '../layouts/LayoutAdmin';
import NotFound404 from '../layouts/NotFound404';
import BuildGuides from '../pages/BuildGuides';
import AboutUs from '../pages/infoPages/AboutUs';
import SingleBuildGuide from '../pages/SingleBuildGuide';
import Home from "../pages/Home";
import CartPayment from '../pages/CartPayment';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageProducts from '../pages/admin/ManageProducts';
import TermsConditions from '../pages/infoPages/TermsConditions';
import ShippingReturnPolicy from '../pages/infoPages/ShippingReturnPolicy'
import Contact from '../pages/Contact'
import PrivacyPolicy from '../pages/infoPages/PrivacyPolicy';
import MyFavoriteGuides from '../pages/MyFavoriteGuides';
import OrderConfirm from '../pages/OrderConfirm';
import ManageOrders from '../pages/admin/ManageOrders';
import RevenuesReport from '../pages/admin/RevenuesReport';
import OrderReport from '../pages/admin/OrderReport';

const AppRoutes = () => {
    const router = createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children: [
                {path:"/", element:<Home/>},
                {path:"/buildGuides", element:<BuildGuides/>},
                {path:"/myFavoriteGuides", element:<MyFavoriteGuides/>},
                {path:"/singleBuildGuide/:id", element:<SingleBuildGuide/>},
                {path:"/about", element:<AboutUs/>},
                {path:"/cartPayment", element:<CartPayment/>},
                {path:"/termsConditions", element:<TermsConditions/>},
                {path:"/shippingReturnPolicy", element:<ShippingReturnPolicy/>},
                {path:"/privacyPolicy", element:<PrivacyPolicy/>},
                {path:"/contact", element:<Contact/>},
                {path:"/orderConfirm", element:<OrderConfirm/>,}
            ]
        },{
            path:"/admin",
            element:<LayoutAdmin/>,
            children: [
                {path:"/admin", element:<ManageUsers/>},
                {path:"/admin/manageProducts", element:<ManageProducts/>},
                {path:"/admin/manageOrders", element:<ManageOrders/>},
                {path:"/admin/revenuesReport", element:<RevenuesReport />},
                {path:"/admin/ordersReport", element:<OrderReport />}
            ]
        },{
            path:"*",
            element:<NotFound404/>
        }
    ])
  return (
    <RouterProvider router={router}/>
  )
}

export default AppRoutes