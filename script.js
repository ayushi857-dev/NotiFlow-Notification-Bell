    const NAMES = ["Aisha","Rohan","Mira","Kenji","Elena","Tom","Priya"];
    const ACTIONS = ["liked your post","commented: “Great work!”","started following you","mentioned you in a comment","shared your project","sent you a message"];
    let items = [
      { id: 1, name: "Mira", text: "commented: “Love this design!”", ago: "2 min ago", read: false },
      { id: 2, name: "Rohan", text: "liked your post", ago: "1 hour ago", read: false },
      { id: 3, name: "Elena", text: "started following you", ago: "Yesterday", read: true },
    ];
    let nextId = 4;
    const $ = id => document.getElementById(id);
    const COLORS = ["#f472b6,#8b5cf6","#22d3ee,#3b82f6","#34d399,#06b6d4","#facc15,#f97316","#fb7185,#e11d48"];

    function render() {
      const unread = items.filter(i => !i.read).length;
      const c = $("count");
      c.textContent = unread;
      c.classList.toggle("zero", unread === 0);
      $("ping").style.display = unread ? "" : "none";
      $("markAll").style.display = unread ? "" : "none";

      $("list").innerHTML = items.length ? items.map((n, i) => `
        <div class="item ${n.read ? "" : "unread"}" data-id="${n.id}" style="--d:${i * .05}s">
          <div class="avatar" style="background:linear-gradient(135deg,${COLORS[(n.name.length + i) % COLORS.length].split(",").join(",")})">${n.name[0]}</div>
          <div class="txt"><p><b>${n.name}</b> ${n.text}</p><small>${n.ago}</small></div>
        </div>`).join("") : `<div class="empty">You're all caught up 🎉</div>`;
    }

    function shakeBell() {
      const b = $("bell");
      b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
    }

    $("bell").addEventListener("click", () => $("dropdown").classList.toggle("open"));
    document.addEventListener("click", e => {
      if (!$("wrap").contains(e.target)) $("dropdown").classList.remove("open");
    });

    $("list").addEventListener("click", e => {
      const it = e.target.closest(".item"); if (!it) return;
      const n = items.find(x => x.id === +it.dataset.id);
      if (n) n.read = true;
      render();
    });

    $("markAll").addEventListener("click", () => { items.forEach(i => i.read = true); render(); });

    $("simulate").addEventListener("click", () => {
      const name = NAMES[Math.floor(Math.random() * NAMES.length)];
      const text = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
      items.unshift({ id: nextId++, name, text, ago: "Just now", read: false });
      render(); shakeBell();
    });

    render();
  
