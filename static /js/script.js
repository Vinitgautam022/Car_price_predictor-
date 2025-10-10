// Prevent form default submission
function form_handler(event) {
  event.preventDefault();
}

function send_data() {
  document.querySelector('form').addEventListener("submit", form_handler);
  const fd = new FormData(document.querySelector('form'));
  const xhr = new XMLHttpRequest();

  const loader = document.getElementById('loader');
  const prediction = document.getElementById('prediction');

  loader.style.display = "block";
  prediction.innerHTML = "";

  xhr.open('POST', '/predict', true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === XMLHttpRequest.DONE) {
      loader.style.display = "none";
      const price = parseFloat(xhr.responseText);
      animatePrice(price);
    }
  };
  xhr.send(fd);
}

// Animate the price increasing like a speedometer
function animatePrice(finalValue) {
  const prediction = document.getElementById('prediction');
  let current = 0;
  const increment = finalValue / 100; // smooth increments
  const interval = setInterval(() => {
    current += increment;
    prediction.innerHTML = `Predicted Price: ₹${Math.round(current).toLocaleString()}`;
    if (current >= finalValue) {
      clearInterval(interval);
      prediction.innerHTML = `Predicted Price: ₹${finalValue.toLocaleString()}`;
    }
  }, 15);
}
