import { useEffect, useState } from "react";

import AppRouter from "./router/AppRouter";

import PageTransition from "./components/common/PageTransition";

import PageLoader from "./components/common/PageLoader";


function App() {


    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const timer = setTimeout(() => {

            setLoading(false);

        }, 1200);


        return () => {

            clearTimeout(timer);

        };

    }, []);


    return (

        <>

            {loading && <PageLoader />}


            <PageTransition>

                <AppRouter />

            </PageTransition>

        </>

    );

}


export default App;
