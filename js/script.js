function clickAlert() {
    alert('Successfully send message.');
}

//date and time
function updateDateTime() {
        const now = new Date();
        const currentDateTime = now.toLocaleString();
        document.getElementById('dateTime').textContent = currentDateTime;
      }
      setInterval(updateDateTime, 1000);