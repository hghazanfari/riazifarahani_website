 function shareSite() {
    const url = window.location.href;
    const title = document.title || "سایت آموزش ریاضی";

    if (navigator.share) {
      navigator.share({
        title: title,
        text: "ببین چه سایت آموزشی خوبی پیدا کردم 👇",
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      alert("آدرس سایت در کلیپ‌بورد کپی شد ✅");
    }
  }

  
  const audio = document.getElementById("audioPlayer");
  const speedControl = document.getElementById("speedControl");

  speedControl.addEventListener("change", () => {
    audio.playbackRate = parseFloat(speedControl.value);
  });