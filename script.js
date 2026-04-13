function sendMessage() {
  var name = document.getElementById("name").value;
  var output = document.getElementById("output");

  if (name === "") {
    output.innerText = "Please enter your name!";
  } else {
    output.innerText = "Hello " + name + "! Message sent.";
  }
}