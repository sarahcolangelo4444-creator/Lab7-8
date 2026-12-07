// Helper function to display results on the practice page
function show(text) {
    const results = document.querySelector("#results");
    const li = document.createElement("li");
    li.textContent = text;
    results.appendChild(li);
}

// Task 1: Variables and template strings
const name = "Sarah";
const city = "Toronto";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if statements
function ticketLabel(age) {
    if (age < 12) {
        return "Child";
    } else if (age < 65) {
        return "Adult";
    } else {
        return "Senior";
    }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of five places
const places = [
    "Toronto",
    "Mississauga",
    "Oakville",
    "Vancouver",
    "Montreal"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
    show(place);
}


// Task 4: Array of four objects
const practiceItems = [
    { title: "Latte", category: "Drinks", price: 4 },
    { title: "Muffin", category: "Snacks", price: 3 },
    { title: "Sandwich", category: "Meals", price: 8 },
    { title: "Cookie", category: "Snacks", price: 2 }
];

for (const item of practiceItems) {
    show(`${item.title}: $${item.price}`);
}


// Task 5: Function to calculate the total price
function totalPrice(items) {
    let total = 0;

    for (const item of items) {
        total = total + item.price;
    }

    return total;
}

show(`Total price: $${totalPrice(practiceItems)}`);