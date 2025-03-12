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
        <div style={{ width: 220, height: 220 }}>
            <CircularProgressbar
                value={percentage}
                text={`${text}`}
                strokeWidth={9.49}
                styles={buildStyles({
                    pathColor: strokeColor,
                    textColor: strokeColor,
                    trailColor: '#d6d6d6',
                    strokeLinecap: "butt",
                    shapeRendering: "geometricPrecision", // Enables anti-aliasing
                })}
            />
        </div>
    );
};

export default DynamicCircularProgressBar;

