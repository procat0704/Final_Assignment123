document.addEventListener("DOMContentLoaded", function () {
  const sendBtn = document.getElementById("send");
  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");
  const messagesBox = document.getElementById("messages");

  sendBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "" || message === "") {
      alert("請輸入內容！");
      return;
    }

    const box = document.createElement("div");
    box.className = "message";

    const nameEl = document.createElement("div");
    nameEl.textContent = name + "：" + message;

    const dateEl = document.createElement("div");
    dateEl.textContent = new Date().toLocaleString();

    const delBtn = document.createElement("button");
    delBtn.textContent = "刪除留言";
    delBtn.addEventListener("click", function () {
      box.remove();
    });

    box.appendChild(nameEl);
    box.appendChild(dateEl);
    box.appendChild(delBtn);

    messagesBox.appendChild(box);

    nameInput.value = "";
    messageInput.value = "";
  });
});
