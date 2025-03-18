import './App.css';
import React from 'react';
import { use } from 'react';
import DynamicCircularProgressBar from './CircularProgressBar.jsx';
import {getBudgetBakersBalance} from "./data/finances.js";
import {getSanitasWeight} from "./data/weight.js";
import {getMoods} from "./data/diary.js";
import {getHabitEntriesStat} from "./data/habits.js";
import {getTaskStats} from "./data/taskStats.js";


const balancePromise = getBudgetBakersBalance();
const weightPromise = getSanitasWeight();
const moodPromise = getMoods()
const habitNames = ["Kardio", "Meditieren", "Tagebuch", "Training", ]
const habitStatsPromise = getHabitEntriesStat(14, habitNames);
const taskStatsPromise = getTaskStats(7);

function BudgetBalance() {
    const max_balance = 300;
    const balance = use(balancePromise);  // Automatically suspends until resolved
    console.log(balance);
    const balance_percentage = (balance / max_balance) * 100;
    let balance_rounded = Math.round(balance / 10) * 10;
    const output_str = `${balance_rounded} €`;
    return <DynamicCircularProgressBar percentage={balance_percentage} text={output_str} />;
}

function Weight() {
    const max_trend = 0.5;
    const min_trend = -0.5;
    const weight_trend = use(weightPromise);  // Automatically suspends until resolved
    const output_str = weight_trend > 0 ? `+${weight_trend} kg` : `${weight_trend} kg`;
    const weight_percentage = 100 - ((weight_trend - min_trend) / (max_trend - min_trend) * 100);
    return <DynamicCircularProgressBar percentage={weight_percentage} text={output_str} />;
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
    return <DynamicCircularProgressBar percentage={mood_percentage} text={mood_text} />;
}

function Habits() {
    const habit_stats= use(habitStatsPromise)
    const minHabit = 0;
    const maxHabit = 1;
    const habit_percentage = (habit_stats - minHabit) / (maxHabit - minHabit) * 100;
    const habit_text = habit_percentage.toFixed(0) + "%";
    return <DynamicCircularProgressBar percentage={habit_percentage} text={habit_text} />;
}


function TaskStats() {
    const averageCount = use(taskStatsPromise);
    const maxCount = 8;
    const task_percentage = 100 - (averageCount / maxCount) * 100;
    const task_text = `${averageCount.toFixed(0)}`;
    return <DynamicCircularProgressBar percentage={task_percentage} text={task_text} />;
}


function Fallback() {
    return (
        <p>...</p>
    )
}

const App = () => {
    return (
        <div className="App-Wrapper">
            <div className="background" ></div>
            <React.Suspense fallback={Fallback()}>
                <div className="progress-bar-wrapper">
                    <div className="progress-bar-container">
                        <h2>To-Do's</h2>
                        <TaskStats />
                    </div>
                    <div className="progress-bar-container">
                        <h2>Habits</h2>
                        <Habits />
                    </div>
                    <div className="progress-bar-container">
                        <h2>Konto</h2>
                        <BudgetBalance />
                    </div>
                    <div className="progress-bar-container">
                        <h2>Gewicht</h2>
                        <Weight />
                    </div>
                </div>
            </React.Suspense>
        </div>
    );
};

export default App;
