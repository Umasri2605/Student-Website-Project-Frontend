import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";
import SignUp from './user/SignUp.jsx';
import Login from './user/Login.jsx';
import Home from './components/Home.jsx';
import Aboutus from './components/Aboutus.jsx';
import Courses from './components/Courses.jsx';
import Contactus from './components/Contactus.jsx';
import RegisterForm from './components/Register.jsx';
import ForgotPassword from './user/ForgotPassword.jsx';
import ResetPassword from './user/ResetPassword.jsx';
import AccountInformation from './user/AccountInformation.jsx';
import RegisteredCourses from './user/RegisteredCourses.jsx';
import AdminRegisters from './admin/ManageStudents.jsx';
import ViewStudent from './admin/viewDeatils.jsx';
import EditStudent from './admin/EditDeatils.jsx';
import AdminStudents from './admin/ViewRegistrations.jsx';
import ChangePassword from './user/ChangePassword.jsx';
import AddTechnology from './admin/AddTechnology.jsx';
import ManageTechnologies from './admin/ManageTechnology.jsx';
import PaymentForm from './payment/PaymentForm.jsx';
import PendingPayments from './payment/PaymentPending.jsx';
import UserPayments from './user/UserPayments.jsx';
  const router = createBrowserRouter([
    {
        path:"/",
        element:<App></App>,
        children:[
          {
            path:"/signup",
            element:<SignUp></SignUp>
          },
         {
          path:"/login",
          element:<Login></Login>
         },
         {
          path:"/",
          element:<Home></Home>
         },
         {
          path:"/aboutus",
          element:<Aboutus></Aboutus>
         },
         {
          path:"/courses",
          element:<Courses></Courses>
         },
         {
          path:"/contactus",
          element:<Contactus></Contactus>
         },
         {
          path:"/register",
          element:<RegisterForm></RegisterForm>
         },
         {
          path:"/change",
          element:<ChangePassword></ChangePassword>
         },
         {
          path:"/admin-students",
          element:<AdminStudents></AdminStudents>
         },
         {
          path:"/forgot",
          element:<ForgotPassword></ForgotPassword>
        },
        {
          path:"/reset/:token/:username",
          element:<ResetPassword></ResetPassword>
        }, 
        {
          path:"/account-info",
          element:<AccountInformation></AccountInformation>
        }, 
        {
          path:"/registered-courses",
          element:<RegisteredCourses></RegisteredCourses>
        }, 
        {
          path:"/admin-registers",
          element:<AdminRegisters></AdminRegisters>
        },
        {
          path:"/student/:id",
          element:<ViewStudent></ViewStudent>
        },
        {
          path:"/edit-student/:id",
          element:<EditStudent></EditStudent>
        },
        {
          path:"/admin-add-technology",
          element:<AddTechnology></AddTechnology>
        },
        {
          path:"/admin-technologies",
          element:<ManageTechnologies></ManageTechnologies>
        },
        {
          path:"/payments/add",
          element:<PaymentForm></PaymentForm>
        },
        {
          path:"/admin/pending-payments",
          element:<PendingPayments></PendingPayments>
        },
        {
          path:"/payments/history",
          element:<UserPayments></UserPayments>
        }
        ],
      },
      
]);
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}></RouterProvider>
)