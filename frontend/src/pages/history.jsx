import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Paper, Typography } from "@mui/material";

import { AuthContext } from "../contexts/AuthContext";
import "../App.css";

export default function History() {
    const { getHistoryOfUser, addToUserHistory } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch (err) {}
        };
        fetchHistory();
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const handleJoinAgain = async (code) => {
        await addToUserHistory(code);
        navigate(`/${code}`);
    };

    return (
        <div className="historyContainer">
            <div className="navBar">
                <h2>ConvoX</h2>
                <div>
                    <Button variant="outlined" onClick={() => navigate("/home")}>
                        Home
                    </Button>
                </div>
            </div>
            <div className="historyContent">
                <div className="historyHeader">
                    <h1>Meeting History</h1>
                    <p>
                        View your previous meetings and quickly join them again.
                    </p>
                </div>
                <div className="historyList">
                    {meetings.length ? 
                        meetings.map((meeting, index) => (
                            <Paper key={index} className="historyCard" elevation={0}>
                                <div>
                                    <Typography className="historyCode">
                                        {meeting.meetingCode}
                                    </Typography>
                                    <Typography className="historyDate">
                                        {formatDate(meeting.date)}
                                    </Typography>
                                </div>
                                <Button variant="contained" onClick={() => handleJoinAgain(meeting.meetingCode) }>
                                    Join Again
                                </Button>
                            </Paper>
                        ))
                        :
                        <div className="emptyHistory">
                            <h2>No Meetings Yet</h2>
                            <p>
                                Your meeting history will appear here.
                            </p>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
}