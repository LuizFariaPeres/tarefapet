const carousel = document.getElementById('carousel');
  const totalSlides = carousel.children.length;
  let index = 0;

  document.getElementById('next').onclick = () => {
    index = (index + 1) % totalSlides;
    carousel.style.transform = `translateX(-${index * 100}%)`;
  };

  document.getElementById('prev').onclick = () => {
    index = (index - 1 + totalSlides) % totalSlides;
    carousel.style.transform = `translateX(-${index * 100}%)`;
  };