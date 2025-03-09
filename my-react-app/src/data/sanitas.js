import { getCurrentDateString, getFirebaseEndpoint} from "./utils.js";


async function getSanitasWeight() {
    const data_ref = `DATA/Gewichtsdaten/Sanitas`;
    const weight_str = await getFirebaseEndpoint(data_ref);
    // sort the dictionary by date, highest date first
    const weight_dict = JSON.parse(weight_str);
    const weight_dates = Object.keys(weight_dict).sort().reverse();
    const newest_weight_entry = weight_dict[weight_dates[0]];
    console.log(newest_weight_entry);
    return newest_weight_entry;
}

export { getSanitasWeight };