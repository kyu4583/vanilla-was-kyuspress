document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  addLoginEventListener(form);
});

function addLoginEventListener(form) {
  form.addEventListener("click", (evt) => {
    if (evt.target.closest('#loginButton')) {
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      fetch("/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: encodeFormData({email, password}),
      })
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            alert("이메일 혹은 비밀번호가 올바르지 않습니다.");
          }
        })
        .then((responseJson) => {
          sessionStorage.setItem("authorization", responseJson.authorization);
          location.href = "/index.html";
        });
    }
  })
}

function encodeFormData(data) {
  return Object.keys(data).map((key) =>
    `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`).join("&");
}
