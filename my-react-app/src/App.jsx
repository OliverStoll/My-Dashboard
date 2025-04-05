import './App.css';
import React from 'react';
import { use } from 'react';
import DynamicCircularProgressBar from './CircularProgressBar.jsx';
import {getBudgetBakersBalance} from "./data/finances.js";
import {getSanitasWeight} from "./data/weight.js";
import {getHabitEntriesStat} from "./data/habits.js";
import {getTaskStats} from "./data/taskStats.js";


const balancePromise = getBudgetBakersBalance();
const weightPromise = getSanitasWeight();
const habitNames = ["Kardio", "Meditieren", "Tagebuch", "Training", ]
const habitStatsPromise = getHabitEntriesStat(14, habitNames);
const taskStatsPromise = getTaskStats(7);

function BudgetBalance() {
    const max_balance = 250;
    const balance = use(balancePromise);  // Automatically suspends until resolved
    let balance_rounded = Math.round(balance / 10) * 10;
    const output_str = `${balance_rounded} €`;
    let balance_percentage = (balance / max_balance) * 100;
    balance_percentage = Math.min(100, Math.max(0, balance_percentage));
    return [output_str, balance_percentage];
}

function Weight() {
    const max_trend = 0.5;
    const min_trend = -0.5;
    const weight_trend = use(weightPromise);  // Automatically suspends until resolved
    const output_str = weight_trend > 0 ? `+${weight_trend} kg` : `${weight_trend} kg`;
    let weight_percentage = 100 - ((weight_trend - min_trend) / (max_trend - min_trend) * 100);
    weight_percentage = Math.min(100, Math.max(0, weight_percentage));
    return [output_str, weight_percentage];
}

function Moods() {
    const minMood = -1;
    const maxMood = 0.5;
    const averageMood = use(moodPromise);  // Automatically suspends until resolved
    const mood_percentage = (averageMood - minMood) / (maxMood - minMood) * 100;
    let mood_text = "";
    if (averageMood >= 0.6) {
        mood_text = "Sehr Gut";
    } else if (averageMood >= 0.3) {
        mood_text = "Gut";
    } else if (averageMood >= -0.3) {
        mood_text = "Neutral";
    } else if (averageMood >= -1) {
        mood_text = "Geht so";
    } else {
        mood_text = "Schlecht";
    }
    return [mood_text, mood_percentage];
}

function Habits() {
    const habit_stats= use(habitStatsPromise)
    const minHabit = 0;
    const maxHabit = 0.9;
    let habit_percentage = (habit_stats - minHabit) / (maxHabit - minHabit) * 100;
    habit_percentage = Math.min(100, Math.max(0, habit_percentage));
    const habit_text = habit_percentage.toFixed(0) + "%";
    return [habit_text, habit_percentage];
}


function TaskStats() {
    const averageCount = use(taskStatsPromise);
    const maxCount = 8;
    const minCount = 2;
    let taskPercentage = (averageCount - minCount) / (maxCount - minCount) * 100;
    taskPercentage = 100 - taskPercentage;
    taskPercentage = Math.min(100, Math.max(0, taskPercentage));
    const task_text = `${averageCount.toFixed(0)}`;
    return [task_text, taskPercentage];
}



function AllCircularProgressBars() {
    const [budgetText, budgetPercentage] = BudgetBalance();
    const [weightText, weightPercentage] = Weight();
    const [habitText, habitPercentage] = Habits();
    const [taskText, taskPercentage] = TaskStats();
    const avgPercentage = (budgetPercentage + weightPercentage + habitPercentage + taskPercentage) / 4;
    const opacityVal = (1 - (avgPercentage / 100)).toFixed(2);
    const backgroundOpacity = (0.5 * avgPercentage / 100).toFixed(2);

    return (
        <div className="results-wrapper">
            <div style={{'--final-opacity': backgroundOpacity}} className='background2 fade-in'></div>
            <div style={{'--final-opacity': opacityVal}} className="progress-bar-wrapper fade-in">
                <div className="progress-bar-container">
                    <h2>Habits</h2>
                    <DynamicCircularProgressBar percentage={habitPercentage} text={habitText} />
                </div>
                <div className="progress-bar-container">
                    <h2>Gewicht</h2>
                    <DynamicCircularProgressBar percentage={weightPercentage} text={weightText} />
                </div>
                <div className="progress-bar-container">
                    <h2>To-Do's</h2>
                    <DynamicCircularProgressBar percentage={taskPercentage} text={taskText} />
                </div>
                <div className="progress-bar-container">
                    <h2>Konto</h2>
                    <DynamicCircularProgressBar percentage={budgetPercentage} text={budgetText} />
                </div>
            </div>
        </div>
    );
}


const App = () => {
    return (
        <div className="App-Wrapper">
            <div className="background" ></div>
            <React.Suspense>
                <AllCircularProgressBars />
            </React.Suspense>
        </div>
    );
};

export default App;
