

const apiKey = import.meta.env.VITE_API_KEY;
async function fetchData(fromcur, toCur, amount) {
    if (amount <= 0 || isNaN(amount)) {
        throw new Error("Please enter Value above 0");
    }
    if (fromcur === toCur) {
        throw new Error("Please select two different currencies");
    }
    const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/pair/${fromcur}/${toCur}/${amount}`);
    if (!res.ok) { throw new Error("Something went wrong") }
    const data = await res.json();
    return data.conversion_rate
;
}
export default fetchData;