const THEME_STORAGE_KEY = "mu-theme";
const TICKET_STORAGE_KEY = "mu-memory-ticket";

const KITS_ARCHIVE = {
  "1878": {
    era: "1878 – 1902 · Khởi Nguyên",
    maker: "Tự may · Công nhân đường sắt L&YR",
    makerMark: "L&YR",
    number: "1878",
    badge: "assets/images/newton-heath-1878.png",
    title: "Newton Heath L&YR — Sắc Xanh Vàng Đường Sắt",
    history:
      "Tiền thân của Manchester United được thành lập năm 1878 bởi những công nhân xưởng toa xe tuyến đường sắt Lancashire & Yorkshire (Newton Heath). Màu xanh lá và vàng đồng chia đôi thân áo chính là sắc màu công ty đường sắt, mang theo tinh thần lao động bền bỉ của vùng công nghiệp Manchester.",
    craft:
      "Hai mảnh vải cotton dệt dày nhuộm xanh lá đậm và vàng rơm được cắt riêng rồi khâu nối dọc chính giữa ngực. Áo dùng cổ bẻ buộc dây vải thay vì cổ thun, tay dài giữ ấm giữa thời tiết mưa lạnh Bắc nước Anh — khi thấm mưa, chiếc áo nặng gần gấp đôi.",
    fabric: "Cotton dệt nặng tay (Heavyweight Cotton)",
    collar: "Cổ bẻ buộc dây cổ điển (Lace-up)",
    emotion: "Khởi nguồn mộc mạc & Khát vọng sống còn",
    colors: [
      { label: "Xanh đường sắt", hex: "#165b33" },
      { label: "Vàng đồng", hex: "#e0b338" }
    ]
  },
  "1902": {
    era: "1902 · Cuộc Tái Sinh Đổi Tên",
    maker: "Xưởng may địa phương Manchester",
    makerMark: "MUFC",
    number: "02",
    badge: "",
    title: "Bộ Áo Đỏ Đầu Tiên — Khai Sinh Manchester United",
    history:
      "Năm 1902, Newton Heath đứng bên bờ vực giải thể vì nợ nần. Doanh nhân John Henry Davies đã đứng ra cứu CLB, đổi tên thành Manchester United và thay màu xanh-vàng bằng tổ hợp huyền thoại: áo đỏ, quần trắng, tất đen.",
    craft:
      "Sử dụng vải dệt thoi nhuộm đỏ thẫm thủ công kèm cổ chữ V bản trắng khâu nổi. Đây là bước ngoặt định hình bản sắc thị giác Quỷ Đỏ suốt hơn 120 năm sau đó, giúp cầu thủ dễ nhận ra đồng đội giữa màn sương mù đặc quánh ở sân Bank Street.",
    fabric: "Cotton dệt thoi cổ điển",
    collar: "Cổ chữ V viền trắng bản rộng",
    emotion: "Tái sinh từ vực thẳm",
    colors: [
      { label: "Đỏ khởi nguyên", hex: "#b51d1d" },
      { label: "Trắng kem", hex: "#f5efe6" }
    ]
  },
  "1968": {
    era: "29/05/1968 · Chung Kết C1 Wembley",
    maker: "Umbro (Anh Quốc)",
    makerMark: "UMBRO",
    number: "7",
    badge: "assets/images/crest-1968.svg",
    title: "Chiếc Áo Xanh Hoàng Gia — Đêm Hồi Sinh Wembley",
    history:
      "Vì cả Manchester United lẫn Benfica đều chuộng sắc đỏ/trắng, đội quân của Sir Matt Busby bước ra sân Wembley trong bộ áo sân khách màu xanh hoàng gia. Đúng 10 năm sau thảm họa Munich, George Best và Bobby Charlton đã mang chiếc cúp châu Âu đầu tiên về cho nước Anh.",
    craft:
      "Umbro chế tác riêng cho trận chung kết bằng chất liệu cotton pha mịn nhẹ hơn hẳn áo thập niên 50, cổ tròn viền trắng thanh lịch và huy hiệu thành phố Manchester thêu tay sắc nét trên ngực áo.",
    fabric: "Cotton pha nhẹ (Lightweight Cotton Blend)",
    collar: "Cổ tròn viền trắng tối giản",
    emotion: "Nước mắt hồi sinh & Tự hào",
    colors: [
      { label: "Xanh hoàng gia", hex: "#123c8a" },
      { label: "Trắng Wembley", hex: "#f5efe6" }
    ]
  },
  "1992": {
    era: "1992 – 1994 · Kỷ Nguyên Premier League",
    maker: "Umbro (Anh Quốc)",
    makerMark: "UMBRO",
    number: "7",
    badge: "assets/images/crest-1992.svg",
    title: "Chiếc Áo Cổ Dựng Của Vua Eric Cantona",
    history:
      "Gắn liền với chức vô địch nước Anh đầu tiên sau 26 năm chờ đợi (1992–93). Hình ảnh Eric Cantona dựng thẳng phần cổ áo trắng viền đen bước đi hiên ngang tại Old Trafford đã trở thành biểu tượng kinh điển nhất của bóng đá Anh thập niên 90.",
    craft:
      "Bước tiến lớn về dệt may: Umbro ứng dụng sợi polyester jacquard bóng nhẹ, cho phép dệt chìm họa tiết sọc và tên CLB thẳng vào thớ vải. Phần cổ bẻ được may 2 lớp cứng cáp nên khi dựng lên không bị rũ.",
    fabric: "Polyester Jacquard dệt chìm",
    collar: "Cổ bẻ dày trắng viền đen (Cổ dựng)",
    emotion: "Kiêu hãnh & Bản lĩnh đế vương",
    colors: [
      { label: "Đỏ cổ điển", hex: "#a31919" },
      { label: "Trắng cổ áo", hex: "#f5efe6" },
      { label: "Đen viền", hex: "#181615" }
    ]
  },
  "1999": {
    era: "1998 – 1999 · Cú Ăn Ba Lịch Sử (The Treble)",
    maker: "Umbro VapaTech",
    makerMark: "UMBRO",
    number: "20",
    badge: "assets/images/crest-1999.svg",
    title: "Áo Cổ Khóa Kéo — Chứng Nhân Phút 90+3 Camp Nou",
    history:
      "Bộ áo đi vào truyền thuyết khi MU giành trọn Premier League, FA Cup và Champions League trong cùng một mùa giải. Phiên bản đá cúp châu Âu có khung khiên vàng bọc quanh huy hiệu, tỏa sáng trong 102 giây lội ngược dòng trước Bayern Munich.",
    craft:
      "Umbro mất hơn một năm phát triển cấu trúc vải lưới VapaTech giúp thoát nhiệt cực nhanh, kết hợp khóa kéo đen ẩn ngay cổ áo và bo tay đen-trắng đặc trưng — tạo nên một trong những mẫu áo đấu được săn đón nhất mọi thời đại.",
    fabric: "Polyester lưới thoáng khí VapaTech",
    collar: "Cổ kéo khóa đen viền trắng (Zip-collar)",
    emotion: "Vỡ òa tột đỉnh & Bất tử",
    colors: [
      { label: "Đỏ Treble", hex: "#b51515" },
      { label: "Đen khóa cổ", hex: "#181615" },
      { label: "Trắng bo tay", hex: "#f5efe6" }
    ]
  },
  "2008": {
    era: "2007 – 2008 · Đêm Mưa Moscow & Kỷ Niệm 50 Năm Munich",
    maker: "Nike Dri-FIT",
    makerMark: "NIKE",
    number: "7",
    badge: "assets/images/crest-2008.svg",
    title: "Chiếc Áo Tối Giản Đêm Mưa Luzhniki",
    history:
      "Đánh dấu 50 năm ngày tưởng niệm Munich 1958 và chức vô địch Champions League thứ 3 tại Moscow. Một thế hệ rực rỡ với Ronaldo, Rooney, Tevez, Ferdinand, Vidic và cú đẩy luân lưu lịch sử của Van der Sar trong cơn mưa tầm tã.",
    craft:
      "Nike áp dụng triết lý thiết kế siêu tối giản với đường sọc trắng sắc gọn chạy dọc sống lưng, dùng vải NikeSphere / Dri-FIT siêu nhẹ chống đọng nước — giữ áo không bị nặng trĩu suốt 120 phút thi đấu dưới mưa lớn.",
    fabric: "Sợi vi tổng hợp Nike Dri-FIT chống thấm nặng",
    collar: "Cổ tròn thể thao viền đen mảnh",
    emotion: "Nghẹt thở trong mưa & Vinh quang",
    colors: [
      { label: "Đỏ Moscow", hex: "#981313" },
      { label: "Sọc trắng", hex: "#ffffff" },
      { label: "Đen tối giản", hex: "#181615" }
    ]
  }
};

const TROPHY_STORIES = {
  "pl-trophy": {
    tag: "20 Lần Vô Địch Nước Anh · Kỷ Lục",
    title: "Chiếc Cúp Premier League",
    desc: "Từ chức vô địch mở màn kỷ nguyên Ngoại Hạng Anh 1992–93 đến danh hiệu thứ 20 đầy cảm xúc năm 2013 trước khi Sir Alex nghỉ hưu. Chiếc vương miện bạc gắn dải ruy-băng đỏ là biểu tượng thống trị suốt hai thập kỷ.",
    mood: "Kiêu hãnh & Hoài niệm",
    honors: "Các mùa vô địch nổi bật: 1992–93 · 1993–94 · 1995–96 · 1996–97 · 1998–99 · 1999–00 · 2000–01 · 2002–03 · 2006–07 · 2007–08 · 2008–09 · 2010–11 · 2012–13"
  },
  "cl-trophy": {
    tag: "3 Chức Vô Địch Châu Âu · 1968 · 1999 · 2008",
    title: "Chiếc Cúp Tai Voi UEFA Champions League",
    desc: "Ba lần bước lên đỉnh châu Âu gắn với ba dấu mốc thăng trầm nhất lịch sử CLB: hồi sinh sau Munich năm 1968, 102 giây lội ngược dòng thần kỳ năm 1999 và đêm mưa luân lưu nghẹt thở tại Moscow 2008.",
    mood: "Vỡ òa & Bất tử",
    honors: "3 đêm đăng quang: 1968 (Wembley 4–1 Benfica) · 1999 (Camp Nou 2–1 Bayern) · 2008 (Moscow 1–1, pen 6–5 Chelsea)"
  },
  "fa-trophy": {
    tag: "13 Danh Hiệu FA Cup · Mảnh Ghép Cú Ăn Ba 1999",
    title: "Chiếc Cúp Lâu Đời Nhất Thế Giới — FA Cup",
    desc: "Gắn liền với siêu phẩm solo đi vào lịch sử của Ryan Giggs ở trận bán kết đá lại năm 1999 và những trận chung kết giàu cảm xúc tại Wembley — kể cả trong những mùa giải khó khăn nhất.",
    mood: "Truyền thống & Khát vọng",
    honors: "Các cột mốc FA Cup đáng nhớ: 1909 · 1948 · 1963 · 1977 · 1990 · 1994 · 1996 · 1999 · 2004 · 2016 · 2024"
  }
};

const STAND_STORIES = {
  north: {
    tag: "Khán đài phía Bắc · 26.000 chỗ",
    title: "Sir Alex Ferguson Stand",
    desc: "Khán đài ba tầng đồ sộ nhất tại Old Trafford, chính thức đổi tên năm 2011 để tôn vinh 25 năm dẫn dắt của Sir Alex Ferguson. Nơi đây lưu giữ Bảo tàng Manchester United và phòng truyền thống lấp lánh 20 danh hiệu vô địch nước Anh.",
    mood: "Kiêu hãnh & Hoài niệm"
  },
  west: {
    tag: "Khán đài phía Tây · Trái tim hò reo",
    title: "Stretford End",
    desc: "Khán đài cuồng nhiệt nhất nước Anh — nơi tiếng hát Glory Glory Man United vang lên ngay cả trong những đêm mưa lạnh thua đau. Hàng chục bàn thắng phút cuối lịch sử đã được ghi ngay trước khung thành này.",
    mood: "Vỡ òa & Bất khuất"
  },
  south: {
    tag: "Khán đài phía Nam · Đường hầm cầu thủ",
    title: "Sir Bobby Charlton Stand",
    desc: "Mang tên người con sống sót sau thảm họa Munich 1958 và trở thành nhà vô địch châu Âu 1968. Bên dưới khán đài này là đường hầm cũ nơi bao thế hệ huyền thoại bước ra mặt cỏ Old Trafford.",
    mood: "Xúc động & Tri ân"
  },
  east: {
    tag: "Khán đài phía Đông · Đồng hồ 15:04",
    title: "East Stand & Tượng Bộ Ba Thần Thánh",
    desc: "Mặt tiền biểu tượng của Old Trafford với dòng chữ Manchester United rực đỏ, tượng Sir Matt Busby, tượng Bộ ba Best – Law – Charlton và chiếc Đồng hồ Munich dừng mãi ở 15:04 ngày 06/02/1958.",
    mood: "Lặng người & Tự hào"
  }
};

/* --------------------------------------------------------------------------
   2. CHẾ ĐỘ ÁNH SÁNG: BÁO GIẤY 1999 <-> ĐÊM ĐÈN PHA (Buổi 5, 12, 14)
   -------------------------------------------------------------------------- */
const themeToggleBtn = document.getElementById("themeToggle");
const themeToggleLabel = document.getElementById("themeToggleLabel");
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

function getCurrentTheme() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "dark" || explicit === "light") return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute("content", theme);
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = theme === "dark" ? "Báo Giấy 1999" : "Đêm Đèn Pha";
  }
}

function initThemeToggle() {
  applyTheme(getCurrentTheme());

  if (!themeToggleBtn) return;
  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (err) {
      // Bỏ qua nếu trình duyệt chặn storage ở chế độ ẩn danh
    }
  });
}

/* --------------------------------------------------------------------------
   3. THANH TIẾN TRÌNH CUỘN & CUỘN MỞ FORM CHIẾC ÁO ĐỎ (Buổi 12: scroll)
   -------------------------------------------------------------------------- */
const scrollProgressBar = document.getElementById("scrollProgressBar");
const jerseyStage = document.getElementById("jerseyStage");
const toggleJerseyFormBtn = document.getElementById("toggleJerseyFormBtn");
let isJerseyManualClosed = false;

function setJerseyRevealed(revealed) {
  if (!jerseyStage || !toggleJerseyFormBtn) return;
  jerseyStage.classList.toggle("jersey-stage--revealed", revealed);
  toggleJerseyFormBtn.setAttribute("aria-expanded", String(revealed));
  toggleJerseyFormBtn.textContent = revealed
    ? "Thu gọn thân áo ↑"
    : "Mở thân áo để ghi danh ký ức ↓";
}

function initScrollInteractions() {
  const supportsScrollTimeline =
    typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()");

  function handleScroll() {
    // Fallback JS cho thanh tiến trình cuộn khi trình duyệt chưa hỗ trợ scroll()
    if (!supportsScrollTimeline && scrollProgressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgressBar.style.transform = "scaleX(" + ratio + ")";
    }

    // Tự động mở thân chiếc áo đỏ khi người dùng cuộn xuống tới phần form
    if (jerseyStage && !isJerseyManualClosed) {
      const rect = jerseyStage.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.78) {
        setJerseyRevealed(true);
      }
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (toggleJerseyFormBtn) {
    toggleJerseyFormBtn.addEventListener("click", () => {
      const isOpen = jerseyStage.classList.contains("jersey-stage--revealed");
      isJerseyManualClosed = isOpen;
      setJerseyRevealed(!isOpen);
    });
  }
}

/* --------------------------------------------------------------------------
   4. MÔ PHỎNG TƯỞNG NIỆM MUNICH 15:04 (Buổi 11: setTimeout & clearTimeout)
   -------------------------------------------------------------------------- */
const replayMunichBtn = document.getElementById("replayMunichBtn");
const skipToRebirthBtn = document.getElementById("skipToRebirthBtn");
const munichTimeDisplay = document.getElementById("munichTimeDisplay");
const munichStatusText = document.getElementById("munichStatusText");
const munichSteps = document.querySelectorAll(".munich-log__step");
const snowLayer = document.getElementById("snowLayer");
const babesTribute = document.getElementById("babesTribute");
const rebirthBlock = document.getElementById("rebirthBlock");

let munichTimers = [];

function clearMunichTimers() {
  munichTimers.forEach((timerId) => clearTimeout(timerId));
  munichTimers = [];
}

function highlightMunichStep(stepIndex) {
  munichSteps.forEach((item, idx) => {
    item.classList.toggle("munich-log__step--active", idx === stepIndex);
  });
}

function runMunichMemorial() {
  clearMunichTimers();
  if (snowLayer) snowLayer.classList.add("snow-layer--active");
  if (babesTribute) babesTribute.classList.remove("babes-tribute--lit");

  const sequence = [
    {
      delay: 0,
      time: "14:31",
      step: 0,
      status: "Lần cất cánh thứ 1 bị hủy — động cơ trái tăng áp bất thường giữa tuyết lạnh Munich."
    },
    {
      delay: 2000,
      time: "14:35",
      step: 1,
      status: "Lần cất cánh thứ 2 tiếp tục phải dừng khẩn cấp. Hành khách rời khoang rồi lại quay về."
    },
    {
      delay: 4200,
      time: "15:04",
      step: 2,
      status: "Lần thứ 3 trên đường băng đóng tuyết bùn — mất tín hiệu. Thời gian dừng lại mãi ở 15:04."
    }
  ];

  sequence.forEach((entry) => {
    const id = setTimeout(() => {
      if (munichTimeDisplay) munichTimeDisplay.textContent = entry.time;
      if (munichStatusText) munichStatusText.textContent = entry.status;
      highlightMunichStep(entry.step);

      if (entry.step === 2 && babesTribute) {
        babesTribute.classList.add("babes-tribute--lit");
      }
    }, entry.delay);
    munichTimers.push(id);
  });
}

function initMunichMemorial() {
  if (replayMunichBtn) {
    replayMunichBtn.addEventListener("click", runMunichMemorial);
  }

  if (skipToRebirthBtn && rebirthBlock) {
    skipToRebirthBtn.addEventListener("click", () => {
      clearMunichTimers();
      if (snowLayer) snowLayer.classList.remove("snow-layer--active");
      rebirthBlock.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

/* --------------------------------------------------------------------------
   5. CAROUSEL: 4 ĐÊM THĂNG TRẦM (Buổi 14: State -> Render + Biên + Auto)
   -------------------------------------------------------------------------- */
const slides = document.querySelectorAll("#memoryCarousel .slide");
const carouselDots = document.querySelectorAll("#carouselDots .dot");
const slideInfo = document.getElementById("slideInfo");
const carouselClock = document.getElementById("carouselClock");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const toggleAutoBtn = document.getElementById("toggleAutoBtn");

let currentIndex = 0;
let autoSlideId = null;
let isAutoPlaying = true;

function showSlide(index) {
  if (slides.length === 0) return;

  slides.forEach((slide) => slide.classList.remove("slide--active"));
  slides[index].classList.add("slide--active");

  carouselDots.forEach((dot, idx) => {
    dot.classList.toggle("dot--active", idx === index);
  });

  if (slideInfo) {
    slideInfo.textContent = "Khung 0" + (index + 1) + " / 0" + slides.length;
  }

  if (carouselClock) {
    carouselClock.textContent = slides[index].dataset.clock || "OLD TRAFFORD";
  }
}

function nextSlide() {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }
  showSlide(currentIndex);
}

function startAutoSlide() {
  clearInterval(autoSlideId);
  autoSlideId = setInterval(nextSlide, 4500);
  isAutoPlaying = true;
  if (toggleAutoBtn) {
    toggleAutoBtn.textContent = "Tạm dừng cuộn phim";
  }
}

function stopAutoSlide() {
  clearInterval(autoSlideId);
  autoSlideId = null;
  isAutoPlaying = false;
  if (toggleAutoBtn) {
    toggleAutoBtn.textContent = "Tiếp tục chiếu phim";
  }
}

function initCarousel() {
  if (slides.length === 0) return;

  showSlide(currentIndex);

  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);

  carouselDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = Number(dot.dataset.index);
      showSlide(currentIndex);
    });
  });

  if (toggleAutoBtn) {
    toggleAutoBtn.addEventListener("click", () => {
      if (isAutoPlaying) {
        stopAutoSlide();
      } else {
        startAutoSlide();
      }
    });
  }

  // Tôn trọng tùy chọn giảm chuyển động của người dùng
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    stopAutoSlide();
  } else {
    startAutoSlide();
  }
}

/* --------------------------------------------------------------------------
   6. HỘP KÝ ỨC: LỌC CẢM XÚC + TÌM KIẾM REALTIME + LẬT THẺ 3D (Buổi 11–12)
   -------------------------------------------------------------------------- */
const emotionFilterBtns = document.querySelectorAll("#emotionFilters .filter-btn");
const memorySearchInput = document.getElementById("memorySearch");
const memoryCards = Array.from(document.querySelectorAll("#memoryGrid .memory-card"));
const archiveCount = document.getElementById("archiveCount");
const archiveEmpty = document.getElementById("archiveEmpty");

let activeEmotion = "all";

function updateMemoryGrid() {
  const query = memorySearchInput ? memorySearchInput.value.toLowerCase().trim() : "";

  const matchedCards = memoryCards.filter((card) => {
    const emotionMatch = activeEmotion === "all" || card.dataset.emotion === activeEmotion;
    const textContent = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
    const queryMatch = textContent.includes(query);
    const isVisible = emotionMatch && queryMatch;

    card.classList.toggle("is-hidden", !isVisible);
    return isVisible;
  });

  if (archiveCount) {
    archiveCount.textContent =
      "Đang mở " + matchedCards.length + " / " + memoryCards.length + " mảnh ký ức trong hộp lưu trữ";
  }

  if (archiveEmpty) {
    archiveEmpty.classList.toggle("is-hidden", matchedCards.length > 0);
  }
}

function initMemoryArchive() {
  emotionFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeEmotion = btn.dataset.emotion;
      emotionFilterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
      btn.classList.add("filter-btn--active");
      updateMemoryGrid();
    });
  });

  if (memorySearchInput) {
    memorySearchInput.addEventListener("input", updateMemoryGrid);
  }

  // Bấm nút "Lật mặt sau" trên mỗi tấm ảnh Polaroid 3D
  memoryCards.forEach((card) => {
    const flipButtons = card.querySelectorAll(".memory-card__flip-btn");
    flipButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        card.classList.toggle("memory-card--flipped");
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6.5 KHO TỦ ĐỒ CÁC BỘ ÁO ĐẤU MU QUA TỪNG THỜI KỲ (Buổi 11–12)
   -------------------------------------------------------------------------- */
const lockerSlots = document.querySelectorAll("#lockerRack .locker-slot");
const kitModel = document.getElementById("kitModel");
const kitBadgeImg = document.getElementById("kitBadgeImg");
const kitMakerMark = document.getElementById("kitMakerMark");
const kitDisplayNumber = document.getElementById("kitDisplayNumber");
const kitPalette = document.getElementById("kitPalette");

const kitEra = document.getElementById("kitEra");
const kitMaker = document.getElementById("kitMaker");
const kitTitle = document.getElementById("kitTitle");
const kitHistory = document.getElementById("kitHistory");
const kitCraft = document.getElementById("kitCraft");
const kitFabric = document.getElementById("kitFabric");
const kitCollarType = document.getElementById("kitCollarType");
const kitEmotion = document.getElementById("kitEmotion");

function renderKit(kitKey) {
  const kit = KITS_ARCHIVE[kitKey];
  if (!kit) return;

  lockerSlots.forEach((slot) => {
    const active = slot.dataset.kit === kitKey;
    slot.classList.toggle("locker-slot--active", active);
    slot.setAttribute("aria-selected", String(active));
  });

  if (kitModel) {
    kitModel.className = "kit-full kit-model--" + kitKey;
  }
  if (kitBadgeImg) {
    if (kit.badge) {
      kitBadgeImg.setAttribute("src", kit.badge);
      kitBadgeImg.classList.remove("is-hidden");
    } else {
      kitBadgeImg.classList.add("is-hidden");
    }
  }
  if (kitMakerMark) kitMakerMark.textContent = kit.makerMark;
  if (kitDisplayNumber) kitDisplayNumber.textContent = kit.number;

  if (kitEra) kitEra.textContent = kit.era;
  if (kitMaker) kitMaker.textContent = kit.maker;
  if (kitTitle) kitTitle.textContent = kit.title;
  if (kitHistory) kitHistory.textContent = kit.history;
  if (kitCraft) kitCraft.textContent = kit.craft;
  if (kitFabric) kitFabric.textContent = kit.fabric;
  if (kitCollarType) kitCollarType.textContent = kit.collar;
  if (kitEmotion) kitEmotion.textContent = kit.emotion;

  if (kitPalette) {
    kitPalette.textContent = "";
    kit.colors.forEach(({ label, hex }) => {
      const chip = document.createElement("span");
      chip.className = "kit-palette__chip";

      const dot = document.createElement("span");
      dot.className = "kit-palette__dot";
      dot.style.backgroundColor = hex;

      const text = document.createElement("span");
      text.textContent = label + " (" + hex + ")";

      chip.appendChild(dot);
      chip.appendChild(text);
      kitPalette.appendChild(chip);
    });
  }
}

function initKitLocker() {
  if (lockerSlots.length === 0) return;

  lockerSlots.forEach((slot) => {
    slot.addEventListener("click", () => {
      renderKit(slot.dataset.kit);
    });
  });

  renderKit("1878");
}

/* --------------------------------------------------------------------------
   7. PHÒNG TRƯNG BÀY 3D & 360° VR OLD TRAFFORD + CÚP VÔ ĐỊCH (Buổi 12)
   -------------------------------------------------------------------------- */
const showcaseTabs = document.querySelectorAll(".showcase-tab");
const sketchfabIframe = document.getElementById("sketchfabIframe");
const sketchfabCaption = document.getElementById("sketchfabCaption");

const standChips = document.querySelectorAll(".stand-chip[data-stand]");
const standTag = document.getElementById("standTag");
const standTitle = document.getElementById("standTitle");
const standDesc = document.getElementById("standDesc");
const standMood = document.getElementById("standMood");
const trophyHonors = document.getElementById("trophyHonors");
const standQuickNav = document.getElementById("standQuickNav");

function renderSideStory(info, showStandNav) {
  if (!info) return;
  if (standTag) standTag.textContent = info.tag;
  if (standTitle) standTitle.textContent = info.title;
  if (standDesc) standDesc.textContent = info.desc;
  if (standMood) standMood.textContent = "Bậc cảm xúc: " + info.mood;
  if (standQuickNav) {
    standQuickNav.classList.toggle("is-hidden", !showStandNav);
    standQuickNav.hidden = !showStandNav;
  }
  if (trophyHonors) {
    const hasHonors = !showStandNav && Boolean(info.honors);
    trophyHonors.textContent = hasHonors ? info.honors : "";
    trophyHonors.classList.toggle("is-hidden", !hasHonors);
    trophyHonors.hidden = !hasHonors;
  }
}

function selectStand(standKey) {
  const info = STAND_STORIES[standKey];
  if (!info) return;

  standChips.forEach((chip) => {
    chip.classList.toggle("stand-chip--active", chip.dataset.stand === standKey);
  });

  renderSideStory(info, true);
}

function init3DShowcase() {
  showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.mode;
      const embedUrl = tab.dataset.embed;

      showcaseTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("showcase-tab--active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (sketchfabIframe && embedUrl && sketchfabIframe.getAttribute("src") !== embedUrl) {
        sketchfabIframe.setAttribute("src", embedUrl);
        sketchfabIframe.setAttribute("title", "Trình xem tương tác: " + tab.textContent.trim());
      }

      if (sketchfabCaption) {
        sketchfabCaption.textContent = mode === "vr-pitch"
          ? "Đang đứng bên trong Old Trafford 360° (Google Street View) — Kéo chuột xoay 4 hướng lên/xuống/trái/phải để ngắm toàn bộ khán đài."
          : "Đang xem: " + tab.textContent.trim() + " — Kéo chuột xoay 360° hoặc cuộn để phóng to.";
      }

      if (TROPHY_STORIES[mode]) {
        renderSideStory(TROPHY_STORIES[mode], false);
      } else {
        selectStand("north");
      }
    });
  });

  standChips.forEach((chip) => {
    chip.addEventListener("click", () => selectStand(chip.dataset.stand));
  });
}

/* --------------------------------------------------------------------------
   7.5 ÂM THANH KHÁN ĐÀI ĐÊM THI ĐẤU (Audio Controls)
   -------------------------------------------------------------------------- */
const stadiumAudio = document.getElementById("stadiumAudio");
const ambientAudioBtn = document.getElementById("ambientAudioBtn");

function initStadiumAudio() {
  if (!stadiumAudio || !ambientAudioBtn) return;

  stadiumAudio.volume = 0.45;

  function syncAudioButton() {
    ambientAudioBtn.textContent = stadiumAudio.paused
      ? "Bật âm thanh nền khán đài"
      : "Tạm dừng âm thanh khán đài";
  }

  ambientAudioBtn.addEventListener("click", () => {
    if (stadiumAudio.paused) {
      stadiumAudio.play().catch(() => {});
    } else {
      stadiumAudio.pause();
    }
    syncAudioButton();
  });

  stadiumAudio.addEventListener("play", syncAudioButton);
  stadiumAudio.addEventListener("pause", syncAudioButton);
}

/* --------------------------------------------------------------------------
   7.6 TRÌNH PHÁT THUYẾT MINH LỊCH SỬ MU NỔI GIỮA MÀN HÌNH (YouTube IFrame API)
   Video: https://youtu.be/pqJnmBXKT2w
   -------------------------------------------------------------------------- */
const YT_AUDIO_VIDEO_ID = "pqJnmBXKT2w";
const floatingAudio = document.getElementById("floatingAudio");
const floatingAudioPanel = document.getElementById("floatingAudioPanel");
const floatingAudioStatus = document.getElementById("floatingAudioStatus");
const audioPlayBtn = document.getElementById("audioPlayBtn");
const audioBackBtn = document.getElementById("audioBackBtn");
const audioForwardBtn = document.getElementById("audioForwardBtn");
const audioSpeedBtn = document.getElementById("audioSpeedBtn");
const audioMuteBtn = document.getElementById("audioMuteBtn");
const audioSeekRange = document.getElementById("audioSeekRange");
const audioCurrentTime = document.getElementById("audioCurrentTime");
const audioDuration = document.getElementById("audioDuration");
const audioCollapseBtn = document.getElementById("audioCollapseBtn");
const audioExpandBtn = document.getElementById("audioExpandBtn");

const PLAYBACK_SPEEDS = [1, 1.25, 1.5, 2];
let ytPlayer = null;
let isYtReady = false;
let isYtPlaying = false;
let pendingPlay = false;
let ytProgressTimer = null;
let speedIndex = 0;

function formatMediaTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

function updateFloatingAudioUI(playing) {
  isYtPlaying = playing;
  if (floatingAudio) {
    floatingAudio.classList.toggle("floating-audio--playing", playing);
  }
  if (audioPlayBtn) {
    audioPlayBtn.textContent = playing ? "❚❚ Dừng" : "▶ Phát";
    audioPlayBtn.setAttribute("aria-label", playing ? "Tạm dừng thuyết minh" : "Phát thuyết minh");
  }
  if (floatingAudioStatus) {
    const rate = PLAYBACK_SPEEDS[speedIndex];
    floatingAudioStatus.textContent = playing
      ? "Đang phát thuyết minh · Tốc độ " + rate + "x"
      : "Đã tạm dừng · Bấm phát để nghe tiếp";
  }
}

function startYtProgressLoop() {
  clearInterval(ytProgressTimer);
  ytProgressTimer = setInterval(() => {
    if (!ytPlayer || !isYtReady) return;
    const current = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
    const duration = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;

    if (audioCurrentTime) audioCurrentTime.textContent = formatMediaTime(current);
    if (audioDuration && duration > 0) audioDuration.textContent = formatMediaTime(duration);
    if (audioSeekRange && duration > 0) {
      audioSeekRange.max = String(Math.floor(duration));
      audioSeekRange.value = String(Math.floor(current));
    }
  }, 500);
}

function stopYtProgressLoop() {
  clearInterval(ytProgressTimer);
  ytProgressTimer = null;
}

function initFloatingYouTubeAudio() {
  if (!floatingAudio) return;

  // Nạp YouTube IFrame Player API
  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new window.YT.Player("ytAudioPlayer", {
      height: "1",
      width: "1",
      videoId: YT_AUDIO_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          isYtReady = true;
          const total = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
          if (audioDuration && total > 0) {
            audioDuration.textContent = formatMediaTime(total);
            if (audioSeekRange) audioSeekRange.max = String(Math.floor(total));
          }
          if (pendingPlay) {
            pendingPlay = false;
            ytPlayer.playVideo();
          }
        },
        onStateChange: (event) => {
          const states = window.YT.PlayerState;
          if (event.data === states.PLAYING) {
            updateFloatingAudioUI(true);
            startYtProgressLoop();
          } else if (event.data === states.PAUSED || event.data === states.ENDED) {
            updateFloatingAudioUI(false);
            stopYtProgressLoop();
          }
        },
        onError: () => {
          if (floatingAudioStatus) {
            floatingAudioStatus.textContent = "Không phát được từ YouTube — kiểm tra kết nối mạng.";
          }
        }
      }
    });
  };

  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);

  if (audioPlayBtn) {
    audioPlayBtn.addEventListener("click", () => {
      if (!isYtReady || !ytPlayer) {
        pendingPlay = true;
        if (floatingAudioStatus) floatingAudioStatus.textContent = "Đang kết nối luồng âm thanh...";
        return;
      }
      if (isYtPlaying) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.playVideo();
      }
    });
  }

  function seekBy(deltaSeconds) {
    if (!isYtReady || !ytPlayer) return;
    const current = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
    const duration = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
    const target = Math.max(0, Math.min(duration || current + deltaSeconds, current + deltaSeconds));
    ytPlayer.seekTo(target, true);
    if (audioCurrentTime) audioCurrentTime.textContent = formatMediaTime(target);
    if (audioSeekRange) audioSeekRange.value = String(Math.floor(target));
  }

  if (audioBackBtn) audioBackBtn.addEventListener("click", () => seekBy(-10));
  if (audioForwardBtn) audioForwardBtn.addEventListener("click", () => seekBy(10));

  if (audioSeekRange) {
    audioSeekRange.addEventListener("input", () => {
      if (!isYtReady || !ytPlayer) return;
      const target = Number(audioSeekRange.value);
      ytPlayer.seekTo(target, true);
      if (audioCurrentTime) audioCurrentTime.textContent = formatMediaTime(target);
    });
  }

  if (audioSpeedBtn) {
    audioSpeedBtn.addEventListener("click", () => {
      speedIndex = (speedIndex + 1) % PLAYBACK_SPEEDS.length;
      const nextRate = PLAYBACK_SPEEDS[speedIndex];
      audioSpeedBtn.textContent = nextRate + "x";
      if (isYtReady && ytPlayer && ytPlayer.setPlaybackRate) {
        ytPlayer.setPlaybackRate(nextRate);
      }
      if (isYtPlaying && floatingAudioStatus) {
        floatingAudioStatus.textContent = "Đang phát thuyết minh · Tốc độ " + nextRate + "x";
      }
    });
  }

  if (audioMuteBtn) {
    audioMuteBtn.addEventListener("click", () => {
      if (!isYtReady || !ytPlayer) return;
      if (ytPlayer.isMuted()) {
        ytPlayer.unMute();
        audioMuteBtn.textContent = "Tiếng: Bật";
      } else {
        ytPlayer.mute();
        audioMuteBtn.textContent = "Tiếng: Tắt";
      }
    });
  }

  // Thu gọn / Mở lại thanh điều khiển nổi
  if (audioCollapseBtn && audioExpandBtn && floatingAudioPanel) {
    audioCollapseBtn.addEventListener("click", () => {
      floatingAudioPanel.classList.add("is-hidden");
      floatingAudioPanel.hidden = true;
      audioExpandBtn.classList.remove("is-hidden");
      audioExpandBtn.hidden = false;
      floatingAudio.classList.add("floating-audio--collapsed");
    });

    audioExpandBtn.addEventListener("click", () => {
      floatingAudioPanel.classList.remove("is-hidden");
      floatingAudioPanel.hidden = false;
      audioExpandBtn.classList.add("is-hidden");
      audioExpandBtn.hidden = true;
      floatingAudio.classList.remove("floating-audio--collapsed");
    });
  }
}

/* --------------------------------------------------------------------------
   8. FORM VALIDATION TRÊN CHIẾC ÁO ĐỎ & CUỐNG VÉ 3D LOCALSTORAGE (Buổi 13–14)
   -------------------------------------------------------------------------- */
const memoryForm = document.getElementById("memoryForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const standSelect = document.getElementById("standSelect");
const moodSelect = document.getElementById("moodSelect");
const memoryNoteInput = document.getElementById("memoryNote");

const ticketPlaceholder = document.getElementById("ticketPlaceholder");
const ticketResult = document.getElementById("ticketResult");
const ticket3D = document.getElementById("ticket3D");
const downloadTicketBtn = document.getElementById("downloadTicketBtn");
const flipTicketBtn = document.getElementById("flipTicketBtn");
const clearTicketBtn = document.getElementById("clearTicketBtn");

let currentSavedTicket = null;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^0\d{9}$/;

function setFieldError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  const hasError = message !== "";

  if (errorEl) errorEl.textContent = message;
  if (inputEl) {
    inputEl.classList.toggle("form-field__input--invalid", hasError);
    if (hasError) {
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
  }
  return !hasError;
}

function validateFullName() {
  const value = fullNameInput.value.trim();
  if (value === "") {
    return setFieldError(fullNameInput, "fullNameError", "Vui lòng nhập họ và tên của bạn.");
  }
  if (value.length < 2) {
    return setFieldError(fullNameInput, "fullNameError", "Họ tên cần có ít nhất 2 ký tự.");
  }
  return setFieldError(fullNameInput, "fullNameError", "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    return setFieldError(emailInput, "emailError", "Vui lòng nhập địa chỉ email.");
  }
  if (!emailRegex.test(value)) {
    return setFieldError(emailInput, "emailError", "Email chưa đúng định dạng (ví dụ: fanmu@gmail.com).");
  }
  return setFieldError(emailInput, "emailError", "");
}

function validatePhone() {
  const value = phoneInput.value.trim();
  if (value === "") {
    return setFieldError(phoneInput, "phoneError", "Vui lòng nhập số điện thoại.");
  }
  if (!phoneRegex.test(value)) {
    return setFieldError(phoneInput, "phoneError", "Số điện thoại VN phải gồm 10 chữ số bắt đầu bằng 0.");
  }
  return setFieldError(phoneInput, "phoneError", "");
}

function validateStand() {
  if (standSelect.value === "") {
    return setFieldError(standSelect, "standError", "Hãy chọn khán đài ký ức bạn muốn ngồi.");
  }
  return setFieldError(standSelect, "standError", "");
}

function validateMood() {
  if (moodSelect.value === "") {
    return setFieldError(moodSelect, "moodError", "Hãy chọn bậc cảm xúc gắn với kỷ niệm của bạn.");
  }
  return setFieldError(moodSelect, "moodError", "");
}

function validateMemoryNote() {
  const value = memoryNoteInput.value.trim();
  if (value === "") {
    return setFieldError(memoryNoteInput, "memoryNoteError", "Hãy viết ít nhất một dòng ký ức cùng Manchester United.");
  }
  if (value.length < 8) {
    return setFieldError(memoryNoteInput, "memoryNoteError", "Hãy chia sẻ thêm đôi chút (tối thiểu 8 ký tự).");
  }
  return setFieldError(memoryNoteInput, "memoryNoteError", "");
}

function renderSavedTicket(ticket) {
  currentSavedTicket = ticket;
  const { fullName, email, phone, stand, mood, note, code, savedAt } = ticket;

  document.getElementById("ticketCode").textContent = code;
  document.getElementById("ticketName").textContent = fullName;
  document.getElementById("ticketStand").textContent = stand;
  document.getElementById("ticketMood").textContent = mood;
  document.getElementById("ticketContact").textContent = phone + " · " + email;
  document.getElementById("ticketNote").textContent = "“" + note + "”";
  document.getElementById("ticketSavedAt").textContent = "Phát hành lúc " + savedAt + " · Old Trafford";

  if (ticketPlaceholder) ticketPlaceholder.classList.add("is-hidden");
  if (ticketResult) ticketResult.classList.remove("is-hidden");
  if (ticket3D) ticket3D.classList.remove("ticket-3d--flipped");
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(/\s+/);
  let line = "";
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + " " + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(line + "…", x, currentY);
        return;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

function downloadTicketAsPng(ticket) {
  if (!ticket) return;

  const canvas = document.createElement("canvas");
  canvas.width = 1040;
  canvas.height = 520;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Nền ngoài đậm để nổi bật vết khuyết cuống vé
  ctx.fillStyle = "#181412";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Thân cuống vé giấy cổ điển
  const pad = 28;
  const w = canvas.width - pad * 2;
  const h = canvas.height - pad * 2;
  ctx.fillStyle = "#f7efe0";
  ctx.fillRect(pad, pad, w, h);

  // Dải tiêu đề đỏ Quỷ Đỏ phía trên
  ctx.fillStyle = "#a31919";
  ctx.fillRect(pad, pad, w, 74);

  // Đường kẻ vàng đồng
  ctx.fillStyle = "#c6953a";
  ctx.fillRect(pad, pad + 74, w, 5);

  // Viền đứt cổ điển bên trong
  ctx.save();
  ctx.strokeStyle = "#a31919";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(pad + 14, pad + 92, w - 28, h - 106);
  ctx.restore();

  // Đường xé cuống vé bên phải
  const stubX = 740;
  ctx.save();
  ctx.strokeStyle = "#b8a892";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(stubX, pad + 92);
  ctx.lineTo(stubX, pad + h - 14);
  ctx.stroke();
  ctx.restore();

  // Hai vết khuyết tròn 2 bên cuống vé
  ctx.fillStyle = "#181412";
  ctx.beginPath();
  ctx.arc(pad, canvas.height / 2, 22, 0, Math.PI * 2);
  ctx.arc(pad + w, canvas.height / 2, 22, 0, Math.PI * 2);
  ctx.fill();

  // Chữ trên thanh tiêu đề đỏ
  ctx.fillStyle = "#f5efe6";
  ctx.font = "700 24px Georgia, serif";
  ctx.fillText("MANCHESTER UNITED · OLD TRAFFORD ARCHIVE", pad + 28, pad + 46);

  ctx.fillStyle = "#e0b357";
  ctx.font = "700 22px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(ticket.code, pad + w - 28, pad + 46);
  ctx.textAlign = "left";

  // Nội dung chính bên trái
  ctx.fillStyle = "#a31919";
  ctx.font = "700 15px sans-serif";
  ctx.fillText("MATCHDAY MEMORY PASS · EST. 1878", pad + 32, 148);

  ctx.fillStyle = "#1a1614";
  ctx.font = "700 32px Georgia, serif";
  ctx.fillText(ticket.fullName, pad + 32, 192);

  ctx.fillStyle = "#5a5047";
  ctx.font = "600 17px sans-serif";
  ctx.fillText("Khán đài: " + ticket.stand, pad + 32, 234);
  ctx.fillText("Bậc cảm xúc: " + ticket.mood, pad + 32, 264);
  ctx.fillText("Liên hệ: " + ticket.phone + " · " + ticket.email, pad + 32, 294);

  // Hộp trích dẫn ký ức
  ctx.fillStyle = "#ede2ce";
  ctx.fillRect(pad + 32, 320, 650, 128);
  ctx.fillStyle = "#a31919";
  ctx.fillRect(pad + 32, 320, 6, 128);

  ctx.fillStyle = "#1a1614";
  ctx.font = "italic 19px Georgia, serif";
  drawWrappedText(ctx, "“" + ticket.note + "”", pad + 52, 356, 610, 28, 3);

  // Phần cuống bên phải + dấu mộc đỏ-vàng
  ctx.save();
  ctx.translate(875, 255);
  ctx.rotate(-0.14);
  ctx.strokeStyle = "#a31919";
  ctx.lineWidth = 4;
  ctx.strokeRect(-95, -52, 190, 104);
  ctx.strokeStyle = "#c6953a";
  ctx.lineWidth = 2;
  ctx.strokeRect(-88, -45, 176, 90);
  ctx.fillStyle = "#a31919";
  ctx.font = "700 20px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("OLD TRAFFORD", 0, -6);
  ctx.fillText("VERIFIED", 0, 22);
  ctx.restore();

  ctx.fillStyle = "#5a5047";
  ctx.font = "600 14px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Lưu lúc " + ticket.savedAt, 875, 385);
  ctx.fillText("THEATRE OF DREAMS", 875, 412);

  // Xuất file PNG tải trực tiếp về máy
  const link = document.createElement("a");
  const safeCode = ticket.code.replace(/[^a-zA-Z0-9-]/g, "");
  link.download = "ve-old-trafford-" + safeCode + ".png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function loadTicketFromStorage() {
  let raw = null;
  try {
    raw = localStorage.getItem(TICKET_STORAGE_KEY);
  } catch (err) {
    return;
  }

  // Luôn kiểm tra null trước khi JSON.parse (Buổi 14)
  if (!raw) return;

  try {
    const ticket = JSON.parse(raw);
    if (ticket && ticket.fullName && ticket.email) {
      renderSavedTicket(ticket);
    }
  } catch (err) {
    localStorage.removeItem(TICKET_STORAGE_KEY);
  }
}

function initJerseyForm() {
  if (!memoryForm) return;

  // Realtime chuẩn UX (Modern Web Guidance + Buổi 13):
  // Kiểm tra khi rời ô (blur) và tự xóa lỗi ngay khi người dùng sửa đúng (input/change)
  const fieldValidators = [
    { el: fullNameInput, validate: validateFullName, event: "input" },
    { el: emailInput, validate: validateEmail, event: "input" },
    { el: phoneInput, validate: validatePhone, event: "input" },
    { el: standSelect, validate: validateStand, event: "change" },
    { el: moodSelect, validate: validateMood, event: "change" },
    { el: memoryNoteInput, validate: validateMemoryNote, event: "input" }
  ];

  fieldValidators.forEach(({ el, validate, event }) => {
    if (!el) return;
    el.addEventListener("blur", validate);
    el.addEventListener(event, () => {
      if (el.getAttribute("aria-invalid") === "true") {
        validate();
      }
    });
  });

  // Kiểm tra lại toàn bộ khi submit (Buổi 13: người dùng có thể bấm gửi khi chưa gõ gì)
  memoryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = [
      { ok: validateFullName(), el: fullNameInput },
      { ok: validateEmail(), el: emailInput },
      { ok: validatePhone(), el: phoneInput },
      { ok: validateStand(), el: standSelect },
      { ok: validateMood(), el: moodSelect },
      { ok: validateMemoryNote(), el: memoryNoteInput }
    ];

    const firstInvalid = results.find((item) => !item.ok);
    if (firstInvalid) {
      firstInvalid.el.focus();
      return;
    }

    const ticketData = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      stand: standSelect.value,
      mood: moodSelect.value,
      note: memoryNoteInput.value.trim(),
      code: "#OT-" + String(Math.floor(1958 + Math.random() * 68)),
      savedAt: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    };

    try {
      localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(ticketData));
    } catch (err) {
      // Vẫn hiển thị cuống vé kể cả khi trình duyệt chặn storage
    }

    renderSavedTicket(ticketData);
  });

  if (downloadTicketBtn) {
    downloadTicketBtn.addEventListener("click", () => {
      downloadTicketAsPng(currentSavedTicket);
    });
  }

  if (flipTicketBtn && ticket3D) {
    flipTicketBtn.addEventListener("click", () => {
      const flipped = ticket3D.classList.toggle("ticket-3d--flipped");
      flipTicketBtn.textContent = flipped ? "Quay lại mặt trước vé 3D" : "Lật xem mặt sau vé 3D";
    });
  }

  if (clearTicketBtn) {
    clearTicketBtn.addEventListener("click", () => {
      currentSavedTicket = null;
      try {
        localStorage.removeItem(TICKET_STORAGE_KEY);
      } catch (err) { }
      if (ticketResult) ticketResult.classList.add("is-hidden");
      if (ticketPlaceholder) ticketPlaceholder.classList.remove("is-hidden");
      memoryForm.reset();
      setJerseyRevealed(true);
      fullNameInput.focus();
    });
  }

  loadTicketFromStorage();
}

/* --------------------------------------------------------------------------
   KHỞI CHẠY TOÀN BỘ ỨNG DỤNG (Thứ tự chuẩn Buổi 14: Chọn -> Hàm -> Gọi hàm)
   -------------------------------------------------------------------------- */
initThemeToggle();
initScrollInteractions();
initMunichMemorial();
initCarousel();
initMemoryArchive();
initKitLocker();
init3DShowcase();
initStadiumAudio();
initFloatingYouTubeAudio();
initJerseyForm();
