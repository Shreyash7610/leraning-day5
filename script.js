// API URL that returns 5 cat facts
const URL = "https://meowfacts.herokuapp.com/?count=5";

// Select the HTML element where the fact will be displayed
const factPara = document.querySelector("#fact");

// Select the button element which will trigger fetching facts
const btn = document.querySelector("#btn");


// Async function to fetch cat facts from the API
const getFacts = async () => {

    // Message in console to show request started
    console.log("Getting data....");

    // Fetch data from the API (returns a Promise)
    let response = await fetch(URL);

    // Log the raw response object (status, headers, etc.)
    console.log("Raw Response:", response);

    // Convert response into JSON format
    let data = await response.json();

    // Log the parsed JSON data
    console.log("Parsed JSON:", data);

    // Display the first fact from the array in the webpage
    factPara.innerText = data.data[0];
};


// Add click event listener to button
// When button is clicked, getFacts() function will run
btn.addEventListener("click", getFacts);

// Call getFacts() once when page loads
// This shows a fact immediately without clicking
getFacts();
 