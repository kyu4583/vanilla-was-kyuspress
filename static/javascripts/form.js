async function submitForm(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const nickname = document.getElementById("nickname").value;
  const password = document.getElementById("password").value;
  const userId = email.split("@")[0];

  try {
    // TODO: ajax로 직접 전송 -> form에서 요청을 직접 보내도록 시도
    const response = await fetch(`/user/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: encodeFormData({ userId, password, name: nickname, email }),
    });

    if (response.ok) {
      console.log("회원가입 성공");

      document.getElementById("email").value = "";
      document.getElementById("nickname").value = "";
      document.getElementById("password").value = "";
    } else {
      console.error("회원가입 실패");
    }
  } catch (error) {
    console.error("오류 발생:", error);
  }
}

function encodeFormData(data) {
  return Object.keys(data).map((key) =>
    `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`).join("&");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  form.addEventListener("submit", submitForm);
});
