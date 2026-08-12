import Navbar from "../components/common/Navbar";

import Footer from "../components/common/Footer";


function MainLayout({
children
}){


return (

<div className="min-h-screen bg-[#273338]">


<Navbar />


<main>

{children}

</main>


<Footer />


</div>

)

}


export default MainLayout;