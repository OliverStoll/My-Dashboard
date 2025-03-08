import React from 'react';
import DynamicCircularProgressBar from './CircularProgressBar.jsx';

const App = () => {
    return (
        <div>
            <h1>My Application</h1>
            <DynamicCircularProgressBar percentage={65} />
            <DynamicCircularProgressBar percentage={75} />
            <DynamicCircularProgressBar percentage={85} />
            <DynamicCircularProgressBar percentage={15} />
        </div>
    );
};

export default App;
