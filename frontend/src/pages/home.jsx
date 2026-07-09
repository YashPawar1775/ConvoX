import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button , TextField } from '@mui/material';

import { AuthContext } from '../contexts/AuthContext';
import withAuth from '../utils/withAuth';
import "../App.css";

function HomeComponent() {
    let navigate = useNavigate();

    const [meetingCode, setMeetingCode] = useState("");
    const {addToUserHistory} = useContext(AuthContext);

    const handleJoinVideoCall = async () => {
        if (!meetingCode.trim()) return;
        await addToUserHistory(meetingCode.trim());
        navigate(`/${meetingCode.trim()}`);
    };

    const generateMeetingCode = () => {
        return Math.random().toString(36).substring(2, 10).toUpperCase();
    };
    
    const handleCreateMeeting = async () => {
        const code = generateMeetingCode();
        await addToUserHistory(code);
        navigate(`/${code}`);
    };
        
    return (
        <>
            <div className="navBar">
                <h2>ConvoX</h2>
                <div>
                    <Button variant="outlined" onClick={() => navigate("/history")}>
                        History
                    </Button>
                    <Button variant="contained" style={{backgroundColor:"#D97500"}} onClick={() => {localStorage.removeItem("token"); navigate("/"); }}>
                        Logout
                    </Button>
                </div>
            </div>
            <div className="meetContainer">
                <div className="leftPanel">
                    <div className="heroCard">
                        <span className="badge">🚀 HD Video Meetings</span>
                        <h1>
                            Connect, Collaborate &
                            <span> Meet Instantly</span>
                        </h1>
                        <p>
                            Secure, high-quality video meetings with one click.
                            Join your classes, interviews or team meetings using a meeting code.
                        </p>
                    </div>
                </div>
                <div className="rightPanel">
                    <div className="meetingCard">
                        <h2>Quick Start</h2>
                        <p>Create a new meeting instantly or join an existing one using a meeting code.</p>
                        <Button className="newMeetingBtn" variant="contained" onClick={handleCreateMeeting}>
                            New Meeting
                        </Button>
                        <div className="divider">
                            <span>OR</span>
                        </div>
                        <TextField value={meetingCode} onChange={(e) => setMeetingCode(e.target.value)} label="Meeting Code" variant="outlined" fullWidth />
                        <Button className="joinMeetingBtn" variant="contained" onClick={handleJoinVideoCall}>
                            Join Meeting
                        </Button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default withAuth(HomeComponent)