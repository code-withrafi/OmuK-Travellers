import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";


function AppRouter(){


return (

<BrowserRouter>

<Routes>


<Route

path="/"

element={

<MainLayout>

<Home />

</MainLayout>

}

/>


</Routes>

</BrowserRouter>

)

}


export default AppRouter;