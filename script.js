document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initScrollEffects();
  initButtonInteractions();
  initHeaderScroll();
  initHeaderNavigation();
});


function initAnimations() {

  const view1Text = document.querySelector('.view1 .text');
  const view1Img = document.querySelector('.view1 .img2');
  
  if (view1Text) {
    view1Text.style.opacity = '0';
    view1Text.style.filter = 'blur(10px)';
    view1Text.style.transform = 'translateY(30px)';
    view1Text.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
  }
  
  if (view1Img) {
    view1Img.style.opacity = '0';
    view1Img.style.transform = 'translateY(50px)';
    view1Img.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s';
  }


  setTimeout(() => {
    if (view1Text) {
      view1Text.style.opacity = '1';
      view1Text.style.filter = 'blur(0px)';
      view1Text.style.transform = 'translateY(0)';
    }
  }, 100);

  setTimeout(() => {
    if (view1Img) {
      view1Img.style.opacity = '1';
      view1Img.style.transform = 'translateY(0)';
    }
  }, 400);


  animateHeadingWords();
}

function animateHeadingWords() {
  const headings = document.querySelectorAll('.view1 .text h1');
  
  headings.forEach((heading, index) => {
    const words = heading.textContent.split(' ');
    heading.innerHTML = words.map((word, i) => 
      `<span class="word" style="display: inline-block; opacity: 0; filter: blur(8px); transform: translateY(20px); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index * 0.3) + (i * 0.1)}s">${word}</span>`
    ).join(' ');
  });

  setTimeout(() => {
    document.querySelectorAll('.word').forEach(word => {
      word.style.opacity = '1';
      word.style.filter = 'blur(0)';
      word.style.transform = 'translateY(0)';
    });
  }, 200);
}


function initScrollEffects() {

  const view6 = document.querySelector('.view6');
  if (view6) {
    view6.style.opacity = '0';
    view6.style.filter = 'blur(10px)';
    view6.style.transform = 'translateY(30px)';
    view6.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
    
    const view6Observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          view6.style.opacity = '1';
          view6.style.filter = 'blur(0px)';
          view6.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.3
    });
    
    view6Observer.observe(view6);
  }


  const boxes = document.querySelectorAll('.box7, .box8, .box9');
  const boxObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('box-animate-in');
      }
    });
  }, {
    threshold: 0.2
  });

  boxes.forEach((box, index) => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(20px)';
    box.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    boxObserver.observe(box);
  });

  
  const style = document.createElement('style');
  style.textContent = `
    .box-animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
}

function initHeaderScroll() {
  const header = document.querySelector('header');
  

  header.style.zIndex = '9999';
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.style.backdropFilter = 'blur(10px)';
      header.style.backgroundColor = 'rgba(10, 10, 11, 0.8)';
    } else {
      header.style.backdropFilter = 'blur(0px)';
      header.style.backgroundColor = 'rgb(10, 10, 11)';
    }

    lastScroll = currentScroll;
  });
}


function initButtonInteractions() {

  const buttons = document.querySelectorAll('button');
  
  buttons.forEach(btn => {
    btn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    btn.style.cursor = 'pointer';

    btn.addEventListener('mouseenter', (e) => {
      e.target.style.transform = 'translateY(-2px)';
      
      if (e.target.classList.contains('btn2') || 
          e.target.classList.contains('btn3') || 
          e.target.classList.contains('btn7')) {
        e.target.style.boxShadow = '0 8px 20px rgba(255, 255, 255, 0.2)';
      } else {
        e.target.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
      }
    });

    btn.addEventListener('mouseleave', (e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
    });


    btn.addEventListener('mousedown', (e) => {
      e.target.style.transform = 'translateY(0) scale(0.97)';
    });

    btn.addEventListener('mouseup', (e) => {
      e.target.style.transform = 'translateY(-2px) scale(1)';
    });

    btn.addEventListener('click', (e) => {
      handleButtonClick(e.target);
    });
  });
}

function handleButtonClick(button) {
  const ripple = document.createElement('span');
  ripple.style.position = 'absolute';
  ripple.style.borderRadius = '50%';
  ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
  ripple.style.width = '20px';
  ripple.style.height = '20px';
  ripple.style.animation = 'ripple 0.6s ease-out';
  ripple.style.pointerEvents = 'none';

  button.style.position = 'relative';
  button.style.overflow = 'hidden';
  button.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);

  if (button.classList.contains('btn3')) {
    showNotification('Starting your journey with Linear!');
  } else if (button.classList.contains('btn4')) {
    showNotification('Exploring Linear Agent for Stack...');
  } else if (button.classList.contains('btn5')) {
    showNotification('Learning more about AI assistance...');
  } else if (button.classList.contains('btn6')) {
    showNotification('Contacting sales team...');
  } else if (button.classList.contains('btn7')) {
    showNotification('Getting started with Linear!');
  }
}


function showNotification(message) {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%) translateY(-100px);
    background: rgba(255, 255, 255, 0.95);
    color: #000;
    padding: 15px 30px;
    border-radius: 10px;
    font-family: font2, sans-serif;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);

  setTimeout(() => {
    notification.style.transform = 'translateX(-50%) translateY(-100px)';
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 400);
  }, 3000);
}

const boxes = document.querySelectorAll('.box7, .box8, .box9');
boxes.forEach(box => {
  box.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
  box.style.cursor = 'pointer';

  box.addEventListener('mouseenter', (e) => {
    e.target.style.transform = 'translateY(-10px) scale(1.02)';
    e.target.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
  });

  box.addEventListener('mouseleave', (e) => {
    e.target.style.transform = 'translateY(0) scale(1)';
    e.target.style.boxShadow = 'none';
  });
});

const companyBoxes = document.querySelectorAll('.box1, .box2, .box3, .box4');
companyBoxes.forEach((box, index) => {
  box.style.opacity = '0';
  box.style.transform = 'translateY(30px)';
  box.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
  box.style.cursor = 'pointer';

  box.addEventListener('mouseenter', (e) => {
    e.target.style.transform = 'translateY(-5px) scale(1.05)';
  });

  box.addEventListener('mouseleave', (e) => {
    e.target.style.transform = 'translateY(0) scale(1)';
  });
});


const boxObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = Array.from(companyBoxes).indexOf(entry.target);
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
    }
  });
}, { threshold: 0.5 });

companyBoxes.forEach(box => boxObserver.observe(box));

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    0% {
      transform: translate(-50%, -50%) scale(0);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);


window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const img3 = document.querySelector('.img3');

  if (img3) {
    img3.style.transform = `translateY(${(scrolled - img3.offsetTop) * 0.05}px)`;
  }
});

function initHeaderNavigation() {
  document.querySelectorAll('header h4').forEach(item => {
    item.style.cursor = 'pointer';
    item.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    item.style.position = 'relative';

    const underline = document.createElement('span');
    underline.style.cssText = `
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0%;
      height: 2px;
      background: white;
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    item.appendChild(underline);

    item.addEventListener('mouseenter', (e) => {
      e.target.style.color = 'white';
      e.target.style.transform = 'translateY(-2px)';
      underline.style.width = '100%';
    });

    item.addEventListener('mouseleave', (e) => {
      e.target.style.color = 'rgba(240, 241, 241, 0.67)';
      e.target.style.transform = 'translateY(0)';
      underline.style.width = '0%';
    });

    item.addEventListener('click', (e) => {
      const text = e.target.textContent.toLowerCase();
      let targetSection = null;


      switch(text) {
        case 'product':
          targetSection = document.querySelector('.view2');
          break;
        case 'resources':
          targetSection = document.querySelector('.view3');
          break;
        case 'pricing':
          targetSection = document.querySelector('.view4');
          break;
        case 'customers':
          targetSection = document.querySelector('.view5');
          break;
        case 'now':
          targetSection = document.querySelector('.view6');
          break;
        case 'contact':
          targetSection = document.querySelector('footer');
          break;
      }

      if (targetSection) {
        targetSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });
      }
    });
  });
}