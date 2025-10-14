import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {

    const navigate = useNavigate()

    useEffect(() => {
        setTimeout(() => {
        navigate('/home')
        }, 5000)
    }, [])

    return (
        <div>
            <h1>Landing</h1>
            <p>Landing view.</p>
            <p>Redirecting in 5 seconds to Home View...</p>
        </div>
    );
};

export default Landing;