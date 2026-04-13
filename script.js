function sendMessage() {
  var name = document.getElementById("name").value;
  var output = document.getElementById("output");

  if (name === "") {
    output.innerText = "lakshmi!";
  } else {
    output.innerText = " ";
  }
}