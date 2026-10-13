// Project filter: show only the cards that match the button you click

var buttons = document.querySelectorAll(".filters button");
var projects = document.querySelectorAll(".project");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var topic = this.getAttribute("data-filter");

    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute("aria-pressed", "false");
    }
    this.setAttribute("aria-pressed", "true");

    for (var k = 0; k < projects.length; k++) {
      var topics = projects[k].getAttribute("data-topic");
      if (topic === "all" || topics.indexOf(topic) !== -1) {
        projects[k].classList.remove("is-hidden");
      } else {
        projects[k].classList.add("is-hidden");
      }
    }
  });
}
