import React from 'react';
import "../App.css";
import { useNavigate } from 'react-router-dom';

function LandingPage () {
    const router = useNavigate();

    const handleGuestJoin = () => {
        const code = Math.random().toString(36).substring(2, 10).toUpperCase();
        router(`/${code}`);
    };


    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>ConvoX</h2>
                </div>
                <div className='navlist'>
                    <p onClick={handleGuestJoin}>
                        Join as Guest
                    </p>
                    <p onClick={() => router("/auth", { state: { formState: 1 } })}>
                        Register
                    </p>
                    <div role="button" onClick={() => router("/auth", { state: { formState: 0 } })}>
                        <p>Login</p>
                    </div>
                </div>
            </nav>
            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "#FF9839" }}>Connect</span> with your loved Ones</h1>
                    <p>Cover a distance by ConvoX</p>
                    <div role='button'>
                        <p onClick={() =>router("/auth", { state: { formState: 0 } })}>
                            Get Started
                        </p>
                    </div>
                </div>
                <div>
                    <img src="/mobile.png" alt="" />
                </div>
            </div>
        </div>
    );
}

export default LandingPage;