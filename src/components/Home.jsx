import React from 'react';
import Form from './form';
import Button from './button';
import Nav from './nav';

const Home = () => {
    return (
        <>
        <div>
            <Nav />
            <h1>Welcome to Home</h1>
            <p>This is a simple home page.</p>
            
            <Button type="Click Me" />
        </div>
        </>
    );
};

export default Home;