
//select mid section
const midsection = document.querySelector('.section');

//animation function for midsection
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is in view, add a class to trigger animation
      midsection.classList.add('animate-in');
    } else {
      // Element is out of view, optionally remove class to reset animation
      midsection.classList.remove('animate-in');
    }
  });
}, {
  threshold: 0.5 // Trigger when 50% of the element is visible
});

//run function
observer.observe(midsection);