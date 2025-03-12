import './App.css';
import React from 'react';
import { use } from 'react';
import DynamicCircularProgressBar from './CircularProgressBar.jsx';
import {getBudgetBakersBalance} from "./data/finances.js";
import {getSanitasWeight} from "./data/weight.js";
import {getMoods} from "./data/diary.js";
import {getHabits, getHabitEntriesStat} from "./data/habits.js";
import bgImage from './assets/background.jpg'



const balancePromise = getBudgetBakersBalance();
const weightPromise = getSanitasWeight();
const moodPromise = getMoods()
const habitsPromise = getHabits(false);
const habitStatsPromise = getHabitEntriesStat(30);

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
    const min_bodyfat = 15;
    const max_bodyfat = 28;
    const weight_entry = use(weightPromise);  // Automatically suspends until resolved
    console.log(weight_entry);
    const weight = parseFloat(weight_entry["weight"]);
    const body_fat = parseFloat(weight_entry["fat"]);
    const body_fat_percent = (body_fat - min_bodyfat) / (max_bodyfat - min_bodyfat) * 100;
    const output_str = `${weight} kg`;
    return <DynamicCircularProgressBar percentage={body_fat_percent} text={output_str} />;
}

function Moods() {
    const minMood = -1;
    const maxMood = 0.5;
    const averageMood = use(moodPromise);  // Automatically suspends until resolved
    const mood_percentage = (averageMood - minMood) / (maxMood - minMood) * 100;
    const output_str = averageMood.toFixed(2);
    return <DynamicCircularProgressBar percentage={mood_percentage} text={output_str} />;
}

function Habits() {
    const habit_stats= use(habitStatsPromise)
    const minHabit = 0;
    const maxHabit = 1;
    const habit_percentage = (habit_stats - minHabit) / (maxHabit - minHabit) * 100;
    return <DynamicCircularProgressBar percentage={habit_percentage} text={habit_stats} />;
}


function Fallback() {
    return (
        <p>Loading...</p>
    )
}

const App = () => {
    // get data from the API
    return (
        <React.Suspense fallback={Fallback()}>
            <div className="background" ></div>
            <div className="progress-bar-wrapper">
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
                <div className="progress-bar-container">
                    <h2>Stimmung</h2>
                    <Moods />
                </div>
            </div>
        </React.Suspense>
    );
};

export default App;
