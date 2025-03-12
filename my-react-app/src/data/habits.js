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

function getHabitsNamesToIdMap(habits) {
    let habit_names_to_id = {};
    for (const [habit_id, habit_data] of Object.entries(habits)) {
        habit_names_to_id[habit_data["name"]] = habit_id;
    }
    return habit_names_to_id;
}

async function getHabitEntries(habits, days_offset=14, habit_names=null) {
    const data_ref = `DATA/Habits/Ticktick/Eintr%C3%A4ge`;
    const entries_str = getFirebaseEndpoint({
        data_ref: data_ref,
        order_by: "%22$key%22",
        limit_to_last: days_offset
    });
    console.log("HABITS", habits);

    console.log("HABIT_NAMES", habit_names);

    let all_entries = {};
    let entries_promises = {}
    for (const habit_name of habit_names) {
        const data_ref = `DATA/Habits/Ticktick/Eintr%C3%A4ge/${habit_name}`;
        const entries_str = getFirebaseEndpoint({
            data_ref: data_ref,
            order_by: "%22$key%22",
            limit_to_last: days_offset
        });
        entries_promises[habit_name] = entries_str;
    }
    for (const [habit_name, entries_promise] of Object.entries(entries_promises)) {
        const entries_str = await entries_promise;
        const entries_dict = JSON.parse(entries_str);
        all_entries[habit_name] = entries_dict;
    }

    const current_date = getCurrentDateString(days_offset);
    let all_entries_filtered = {};
    for (const habit_name in all_entries) {
        const habit_data = all_entries[habit_name];
        let habit_entries_filtered = {};
        for (const [date_stamp, entry_data] of Object.entries(habit_data)) {
            const date = `${date_stamp.slice(0, 4)}-${date_stamp.slice(4, 6)}-${date_stamp.slice(6, 8)}`;
            if (date >= current_date) {
                habit_entries_filtered[date] = entry_data;
            }
        }
        all_entries_filtered[habit_name] = habit_entries_filtered;
    }

    console.log("ALL_ENTRIES_FILTERED", all_entries_filtered);
    return all_entries_filtered;
}


function getHabitGoalDaysPerWeek(habit_entry) {
    const repeatRule = habit_entry["repeatRule"];
    const byDay = repeatRule.split("BYDAY=")[1];
    const days = byDay.split(",");
    return days.length;
}

function getHabitNames(habits) {
    let habit_names = [];
    for (const [habit_id, habit_data] of Object.entries(habits)) {
        habit_names.push(habit_data["name"]);
    }
    return habit_names;
}


async function getHabitEntriesStat(days_offset=14, habit_names=null) {
    const habitsPromise = getHabits(true);
    let habits = null;
    // only fetch habits to get habit_names if necessary
    if (!habit_names) {
        habits = await habitsPromise;
        habit_names = getHabitNames(habits);
    }
    const habitEntriesPromise = getHabitEntries(habits, days_offset, habit_names);
    // retrieve habit entries and habits in parallel
    if (!habits) {
        habits = await habitsPromise;
    }
    const habit_entries = await habitEntriesPromise;


    const habit_names_to_id = getHabitsNamesToIdMap(habits);
    let total_avg = [];
    for (const habit_name in habit_entries) {
        const habit_data = habit_entries[habit_name];
        const habit_id = habit_names_to_id[habit_name];
        const habit = habits[habit_id];
        const goal_days_per_week = getHabitGoalDaysPerWeek(habit);

        console.log("HABIT_DATA", habit_data);
        let completed_entries = 0;
        for (const [, entry_data] of Object.entries(habit_data)) {
            if (entry_data.status === 2) {
                completed_entries += 1;
            }
        }
        const avg_completed = completed_entries / days_offset;
        const goal_avg = goal_days_per_week / 7;
        const avg_completed_goal = avg_completed / goal_avg;
        total_avg.push(avg_completed_goal);
    }

    let total_avg_completed = total_avg.reduce((a, b) => a + b, 0) / total_avg.length;
    console.log("TOTAL_HABITS_AVG", total_avg);
    // round to 2 decimal
    total_avg_completed = Math.round(total_avg_completed * 100) / 100;
    return total_avg_completed;
}



export { getHabits, getHabitEntries, getHabitEntriesStat };