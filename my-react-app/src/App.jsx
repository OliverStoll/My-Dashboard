import './App.css';
import React from 'react';
import { use } from 'react';
import DynamicCircularProgressBar from './CircularProgressBar.jsx';
import {getBudgetBakersBalance} from "./data/budgetbakers.js";
import {getSanitasWeight} from "./data/sanitas.js";


const balancePromise = getBudgetBakersBalance();
const weightPromise = getSanitasWeight();

function BudgetBalance() {
    const max_balance = 300;
    const balance = use(balancePromise);  // Automatically suspends until resolved
    console.log(balance);
    const balance_percentage = (balance / max_balance) * 100;
    return <DynamicCircularProgressBar percentage={balance_percentage} text={`${balance} €`} />;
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

const App = () => {
    // get data from the API
    const balance = getBudgetBakersBalance();

    return (

        <React.Suspense fallback={<p>Loading...</p>}>
            <div className="progress-bar-wrapper">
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
    );
};

export default App;
