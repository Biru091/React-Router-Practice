import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Home from './components/Home.jsx'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'
const router=createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {
        path:"",
        element:<Home/>

      },{
        path:'about',
        element:<About/>
      },
      {
        path:'contact',
        element:<Contact/>

      }
    ]
    
  }
])
createRoot(document.getElementById('root')).render(
 <RouterProvider router={router} />
)
