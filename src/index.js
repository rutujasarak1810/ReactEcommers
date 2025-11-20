import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
 import Home from './Component/Home';
//  import About from './Component/About';
 import Contact from './Component/Contact';
 import Reg from './Component/Reg';
 import Login from './Component/Login';
 import Products from './Component/Products';
import Nav from './Component/Nav';
import Error from './Component/Error';
import Productdetails from './Component/Productdetails';
import ThemeProvider from './Context/Themecontext';

const About = React.lazy(()=>import('./Component/About'))

// const  router = createBrowserRouter([
//      {
//            path:'/',
//           element:<Nav/>
//      },
//      {
//           path:'/Home',
//           element:<Home/>
//      },
//      {
//            path:'/About',
//           element:<About/>
//      }
// ]);

const router = createBrowserRouter([
     {
          path:'/',
          element:<Nav/>,
          errorElement:<Error/>,
          children:[
            {
                index:'/home',
                element:<Home/>
           },
            {
                path:'/home',
                element:<Home/>
           },
           {
                path:'/about',
                element:
                <React.Suspense>
                    <About/>
                </React.Suspense>
           },
           {
                path:'/contact',
                element:<Contact/>
           },
               
           {
                path:'/reg',
                element:<Reg/>
           },
           {
                path:'/login',
                element:<Login/>
           },
           {
                path:'/products',
                element:<Products/>
           },
           {
                path:'/productdetails/:pid',
                element:<Productdetails/>
           },
           {
                path:'*',
                element:<Reg/>
           }
          ]

     }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
     <ThemeProvider>
     <RouterProvider router={router}/>
     </ThemeProvider>
);


reportWebVitals();
