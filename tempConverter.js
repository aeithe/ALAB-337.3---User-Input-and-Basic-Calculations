let celsiusInput = prompt("Enter a temperature in Celsius:");

let celsius = Number(celsiusInput);

if (isNaN(celsius) || celsiusInput.trim() === "") {
    alert("Invalid input. Please enter a valid number.");
    console.error(`Invalid input: ${celsiusInput}`);
} else {
    let fahrenheit = (celsius * 9/5) + 32;
    alert(`${celsius}°C is equal to ${fahrenheit}°F.`);
    console.log(`${celsius}°C is equal to ${fahrenheit}°F.`);
}