import { getCurrentDateString, getFirebaseEndpoint} from "./utils";


function calculateAverageCount(focusTimes, days_range, day_start=10, day_end=22) {
    const currentDate = getCurrentDateString(days_range);
    const focusDates = {}
    let dailyAvgs  = []
    for (const date in focusTimes) {
        if (date >= currentDate) {
            focusDates[date] = focusTimes[date];
        }
    }
    for (const [, focusDay] of Object.entries(focusDates)) {
        let focusHours = [];
        let focusMinutes = [];
        for (const [time, focusHour] of Object.entries(focusDay)) {
            if (Number(time) < day_start || Number(time) > day_end) {
                continue;
            }
            for (const [minute, focusMinute] of Object.entries(focusHour)) {
                focusMinutes.push(focusMinute);
            }
            const focusHoursAvg = focusMinutes.reduce((a, b) => a + b, 0) / focusMinutes.length;
            focusHours.push(focusHoursAvg);
        }
        const dailyAvg = focusHours.reduce((a, b) => a + b, 0) / focusHours.length;
        dailyAvgs.push(dailyAvg);
    }
    console.log(dailyAvgs);
    const totalAvg = dailyAvgs.reduce((a, b) => a + b, 0) / dailyAvgs.length;
    return totalAvg;
}



async function getTaskStats(days_range = 7) {
    const dataRef = "DATA/Tasks/TickTick/Aktive-Aufgaben-Stats";
    const data = await getFirebaseEndpoint({data_ref: dataRef, order_by: "%22$key%22", limit_to_last: days_range});
    const focusTimes = JSON.parse(data);
    const averageCount = calculateAverageCount(focusTimes);
    return averageCount;
}

export { getTaskStats };