//constants

    const btn_pixel = document.getElementById('btn_start');
    const audio_start = document.getElementById('audio_start');
    const start = document.getElementById("start_screen");
    const pet_select = document.getElementById("pet_select");
    const pet_card = document.querySelectorAll(".pet_card");
    const select_msg = document.getElementById("select_msg");
    const audio_select = document.getElementById("audio_select")

// button sound effect

  btn_pixel.addEventListener('click', () => {
  if (audio_start) {
    audio_start.currentTime = 0;
    audio_start.play().catch((err) => {
      console.warn("No se pudo reproducir click:", err);
    });
  }

  if (start) start.classList.add('hidden');
  if (pet_select) pet_select.classList.remove('hidden');
});

// pet select screen
    
   pet_card.forEach((card) => {
   card.addEventListener("mouseenter", () => {
    if (card.dataset.audio) {
      const sound_hover = new Audio(card.dataset.audio);
      sound_hover.currentTime = 0;
      sound_hover.play().catch((err) => {
      console.warn("No se pudo reproducir hover:", err);
      });
    }
  });

   pet_card.forEach((card) => {
  card.addEventListener('click', () => {
    if (audio_select) {
    audio_select.currentTime = 0;
    audio_select.play().catch((err) => {
      console.warn("No se pudo reproducir select:", err);
    });
  }
    pet_card.forEach((item) => item.classList.remove('select'));
    card.classList.add('select');

    const nombre = card.dataset.pet;
    select_msg.textContent = `Adoptaste a ${nombre}!`;
    });
  });
 });
