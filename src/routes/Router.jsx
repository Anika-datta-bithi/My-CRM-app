import { createMemoryRouter } from "react-router";
import Home from "../pages/Home";
import OverviewDetails from "../pages/OverViewDEtails";
import Case from "../pages/Case";
import Employee from "../pages/Employee";
import HiringHero from "../Component/Employee/Hiring/HiringHero";
import Hiring from "../pages/Hiring";
import HiringHeroTwo from "../Component/Employee/Hiring/HiringHeroTwo";
import HiringTwo from "../pages/HiringTwo";


const router = createMemoryRouter([
  {
    path: "/",
    element: <Home />
  },{
    path:'/overview',
    element:<OverviewDetails/>
  },{
    path:'/case',
    element:<Case/>
  },{
    path:'/employee',
    element:<Employee/>
  },{
    path:'/hiring',
    element:<Hiring/>
  },{
    path:'/hiringTwo',
    element:<HiringTwo/>
  }
]);

export default router;