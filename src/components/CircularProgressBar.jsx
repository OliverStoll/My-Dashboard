import React from 'react';
import {buildStyles, CircularProgressbar} from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import * as d3 from 'd3';


function getCircleColor(percentage) {
    const interpolateColor = d3.scaleLinear()
        .domain([0, 50, 100])
        .range(['red', 'yellow', 'green'])
        .clamp(true);
    return interpolateColor(percentage);
}

function clampPercentage(percentage) {
    return Math.min(100, Math.max(5, percentage));
}

const DynamicCircularProgressBar = ({percentage, text }) => {
    const clampedPercentage = clampPercentage(percentage);
    const strokeColor = getCircleColor(clampedPercentage);
    text = text || `${percentage}`;
    const strokeWidth = 9.49;
    const buildStyle = buildStyles({
        pathColor: strokeColor,
        textColor: strokeColor,
        trailColor: '#d6d6d6',
        strokeLinecap: "butt",
        shapeRendering: "geometricPrecision", // Enables anti-aliasing
    })

    return (
        <div >
            <CircularProgressbar
                value={clampedPercentage} text={`${text}`} strokeWidth={strokeWidth} styles={buildStyle}
            />
        </div>
    );
};

export default DynamicCircularProgressBar;

