import { getCurrentDateString, getFirebaseEndpoint } from "./utils.js";


async function getHabits(filter_archived=false) {
    const habit_ref = `DATA/Habits/Ticktick/Habits`;
    const habits_str = await getFirebaseEndpoint({data_ref:habit_ref});
    const habits_dict = JSON.parse(habits_str);
    if (filter_archived) {
        const active_habits = {};
        for (const [habit_id, habit_data] of Object.entries(habits_dict)) {
            if (habit_data["status"] === 0) {
                active_habits[habit_id] = habit_data;
            }
        }
        return active_habits;
    }
    return habits_dict;
}

async function getHabitEntries(days_offset=30, habit_names=null) {
    const habits = await getHabits(true);
    console.log("HABITS", habits);
    if (!habit_names) {
        habit_names = [];
        for (const [habit_id, habit_data] of Object.entries(habits)) {
            habit_names.push(habit_data["name"]);
        }
    }
    console.log("HABIT_NAMES", habit_names);

    let all_entries = {};
    for (const habit_name of habit_names) {
        const data_ref = `DATA/Habits/Ticktick/Eintr%C3%A4ge/${habit_name}`;
        const entries_str = await getFirebaseEndpoint({
            data_ref: data_ref,
            order_by: "%22$key%22",
            limit_to_last: days_offset
        });
        all_entries[habit_name] = JSON.parse(entries_str);
    }

    console.log(all_entries);
    return all_entries;
}


async function getHabitEntriesStat(days_offset=30, habit_names=null) {
    const habit_entries = await getHabitEntries(days_offset, habit_names);
    let total_avg = [];
    for (const habit_name in habit_entries) {
        const habit_data = habit_entries[habit_name];
        console.log("HABIT_DATA", habit_data);
        const total_entries = habit_data.length;
        const completed_entries = habit_data.filter(item => item.status === 2);
        const completed_count = completed_entries.length;
        const avg_completed = completed_count / total_entries;
        total_avg.push(avg_completed);
    }

    const total_avg_completed = total_avg.reduce((a, b) => a + b, 0) / total_avg.length;
    console.log("TOTAL_HABITS_AVG", total_avg);
    return total_avg_completed;
}



export { getHabits, getHabitEntries, getHabitEntriesStat };