import { getFirebaseEndpoint } from "./utils.js";


async function getHabits() {
    const habit_ref = `DATA/Habits/Ticktick/Habits`;
    const habits_str = await getFirebaseEndpoint(habit_ref);
    const habits_dict = JSON.parse(habits_str);
    return habits_dict;
}

async function getHabitEntries() {
    const data_ref = `DATA/Habits/TickTick/Einträge`;
    const entries_str = await getFirebaseEndpoint(data_ref);
    const entries_dict = JSON.parse(entries_str);
    return entries_dict;
}


export { getHabits, getHabitEntries };