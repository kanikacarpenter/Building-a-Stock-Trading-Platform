import React from "react";

import Temp from "./Temp"; // ✅ Correct relative path
import TopBar from "./TopBar"; // ✅ Correct relative path

const Home = () => {
    return (
        <>
            <TopBar />
            <Temp />
        </>
    );
};

export default Home;
