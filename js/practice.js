const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables and a template string.
const name = "Sarah";
const city = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Return a ticket category based on age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Count and list places.
const places = ["Toronto", "Mississauga", "Oakville", "Ottawa", "Montreal"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: List objects and their prices.
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 8 },
  { title: "Tea", category: "Drinks", price: 2 }
];
for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Add the prices of all objects and return the total.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total: $${totalPrice(cafeItems)}`);
