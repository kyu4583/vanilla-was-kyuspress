async function submitForm(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const nickname = document.getElementById("nickname").value;
  const password = document.getElementById("password").value;
  const userId = email.split("@")[0];

  const queryString = `/user/create?userId=${encodeURIComponent(userId)}&password=${encodeURIComponent(password)}&name=${encodeURIComponent(nickname)}&email=${encodeURIComponent(email)}`;

  try {
    const response = await fetch(queryString);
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

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  form.addEventListener("submit", submitForm);
});
