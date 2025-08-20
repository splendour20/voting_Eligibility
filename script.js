document.getElementById("voteForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form from refreshing page

  let name = document.getElementById("name").value;
  let age = Number(document.getElementById("age").value);

  if (age >= 18) {
    alert("Hello " + name + "! 🎉 You are eligible to vote.");
  } else if (age > 0 && age < 18) {
    alert("Hello " + name + "! ❌ You are not eligible to vote yet.");
  } else {
    alert("Please enter a valid age.");
  }

  // Also log result in console
  console.log("Name: " + name + ", Age: " + age);
});

