import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import * as d3 from 'd3';


const DynamicCircularProgressBar = ({percentage, text }) => {
    const interpolateColor = d3.scaleLinear()
        .domain([0, 50, 100])
        .range(['red', 'yellow', 'green'])
        .clamp(true);
    const strokeColor = interpolateColor(percentage);
    text = text || `${percentage}`;

    return (
        <div style={{ width: 200, height: 200 }}>
            <CircularProgressbar
                value={percentage}
                text={`${text}`}
                styles={buildStyles({
                    pathColor: strokeColor,
                    textColor: strokeColor,
                    trailColor: '#d6d6d6',
                })}
            />
        </div>
    );
};

export default DynamicCircularProgressBar;

