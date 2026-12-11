window.onload = function() {
  var texts = ["BSIT STUDENT", "GRAPHIC DESIGNER"];
  var i = 0;
  var speed = 150;
  var backspaceSpeed = 100;
  var element = document.getElementById("typewriter");

  function typeWriter() {
      var text = texts[i];
      var j = 0;
      element.innerHTML = '';
      
      function typeNext() {
          if (j < text.length) {
              element.innerHTML += text.charAt(j);
              j++;
              setTimeout(typeNext, speed);
          } else {
              setTimeout(backspace, 1000);
          }
      }

      function backspace() {
          var currentText = element.innerHTML;
          if (currentText.length > 0) {
              element.innerHTML = currentText.substring(0, currentText.length - 1);
              setTimeout(backspace, backspaceSpeed);
          } else {
              i = (i + 1) % texts.length;
              setTimeout(typeWriter, 1000);
          }
      }

      typeNext();
  }

  typeWriter();
};
var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");
    function opentab(tabName) {
        for(tablink of tablinks){
            tablink.classList.remove("active-link");
        }
        for(tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }
        event.currentTarget.classList.add("active-link");
        document.getElementById(tabName).classList.add("active-tab");
    }

var sidemenu = document.getElementById("sidemenu");

function openmenu(){
    sidemenu.style.right = "0";
}
function closemenu(){
    sidemenu.style.right = "-200px";
}
function toggleDetails(section) {
  var content = document.getElementById(section + '-details');
  var icon = document.getElementById('icon-' + section).getElementsByTagName('img')[0];

  if (content.style.display === "none" || content.style.display === "") {
      content.style.display = "block";
      content.classList.add('show');
      icon.src = "https://img.icons8.com/windows/32/sort-down.png";
  } else {
      content.style.display = "none";
      content.classList.remove('show');
      icon.src = "https://img.icons8.com/material-outlined/50/sort-up.png";
  }
}



const scriptURL = 'https://script.google.com/macros/s/AKfycbw0yA1IUc03j6Ettj0VRnkQVB0rTOMUEsrFyqRH-9m_BJGMFYuiUG-XhDZ3rXixb3iklA/exec'
  const form = document.forms['submit-to-google-sheet']
  const msg = document.getElementById("msg")

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response => {
        msg.innerHTML = "Message sent successfully!"
        setTimeout(function(){
          msg.innerHTML = ""
        },5000)
        form.reset()
      })
      .catch(error => console.error('Error!', error.message))
  })
