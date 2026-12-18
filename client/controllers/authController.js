(() => {
  const { showAlert, clearAlert, setupPasswordToggles, setupStrengthMeter } = window.IMoviesAuthView;

  function redirectAfterAuth() {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    window.location.href = next && next.startsWith("/") ? next : "index.html";
  }

  function initLoginForm() {
    const form = document.getElementById("login-form");
    if (!form) return;
    const alertEl = document.getElementById("auth-alert");
    const submitBtn = document.getElementById("login-submit");
    const demoBtn = document.getElementById("demo-login-btn");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearAlert(alertEl);
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;

      submitBtn.disabled = true;
      submitBtn.textContent = "Signing in...";
      try {
        await window.IMoviesAPI.login({ email, password });
        showAlert(alertEl, "Welcome back! Redirecting to IMOVIES...", "success");
        setTimeout(redirectAfterAuth, 500);
      } catch (err) {
        showAlert(alertEl, err.message, "error");
        submitBtn.disabled = false;
        submitBtn.textContent = "Sign In to IMOVIES";
      }
    });

    if (demoBtn) {
      demoBtn.addEventListener("click", async () => {
        clearAlert(alertEl);
        demoBtn.disabled = true;
        demoBtn.textContent = "Preparing Demo Pass...";
        const demoUser = {
          name: "Aarav Sharma",
          email: "aarav.sharma@imovies.in",
          phone: "+91 98765 43210",
          password: "Cinema2026!",
        };
        try {
          await window.IMoviesAPI.login({ email: demoUser.email, password: demoUser.password });
          showAlert(alertEl, "Signed in as Aarav Sharma. Entering theater...", "success");
          setTimeout(redirectAfterAuth, 450);
        } catch {
          try {
            const otpRes = await window.IMoviesAPI.sendOtp(demoUser.phone);
            const verified = await window.IMoviesAPI.verifyOtp(demoUser.phone, otpRes.demoOtp);
            await window.IMoviesAPI.register({ ...demoUser, otpToken: verified.otpToken });
            showAlert(alertEl, "Demo account ready! Entering theater...", "success");
            setTimeout(redirectAfterAuth, 450);
          } catch (regErr) {
            showAlert(alertEl, regErr.message, "error");
            demoBtn.disabled = false;
            demoBtn.textContent = "Instant Demo Member Sign-In";
          }
        }
      });
    }
  }

  function initRegisterForm() {
    const form = document.getElementById("register-form");
    if (!form) return;
    const alertEl = document.getElementById("auth-alert");
    const submitBtn = document.getElementById("register-submit");
    const phoneInput = document.getElementById("reg-phone");
    const sendOtpBtn = document.getElementById("send-otp-btn");
    const verifyOtpBtn = document.getElementById("verify-otp-btn");
    const otpEntryRow = document.getElementById("otp-entry-row");
    const otpInput = document.getElementById("reg-otp");
    const otpBadge = document.getElementById("otp-status-badge");
    const otpHint = document.getElementById("otp-demo-hint");

    let verifiedOtpToken = "";
    let verifiedPhoneSnapshot = "";

    function resetOtpState() {
      verifiedOtpToken = "";
      verifiedPhoneSnapshot = "";
      otpBadge.textContent = "Not Verified";
      otpBadge.style.background = "rgba(255,255,255,0.1)";
      otpBadge.style.color = "#cbd5e1";
    }

    phoneInput.addEventListener("input", () => {
      if (verifiedPhoneSnapshot && phoneInput.value.trim() !== verifiedPhoneSnapshot) {
        resetOtpState();
      }
    });

    sendOtpBtn.addEventListener("click", async () => {
      clearAlert(alertEl);
      const phone = phoneInput.value.trim();
      sendOtpBtn.disabled = true;
      sendOtpBtn.textContent = "Sending...";
      try {
        const res = await window.IMoviesAPI.sendOtp(phone);
        resetOtpState();
        otpEntryRow.style.display = "flex";
        otpHint.style.display = "block";
        otpHint.textContent = `SMS OTP sent to ${res.mobile} — Verification Code: ${res.demoOtp} (valid 5 mins)`;
        otpBadge.textContent = "OTP Sent";
        otpInput.focus();
      } catch (err) {
        showAlert(alertEl, err.message, "error");
      } finally {
        sendOtpBtn.disabled = false;
        sendOtpBtn.textContent = "Resend OTP";
      }
    });

    verifyOtpBtn.addEventListener("click", async () => {
      clearAlert(alertEl);
      const phone = phoneInput.value.trim();
      const otp = otpInput.value.trim();
      verifyOtpBtn.disabled = true;
      verifyOtpBtn.textContent = "Checking...";
      try {
        const res = await window.IMoviesAPI.verifyOtp(phone, otp);
        verifiedOtpToken = res.otpToken;
        verifiedPhoneSnapshot = phone;
        otpBadge.textContent = "Verified ✓";
        otpBadge.style.background = "rgba(16, 185, 129, 0.2)";
        otpBadge.style.color = "#6ee7b7";
        otpHint.textContent = `Mobile ${res.mobile} verified successfully.`;
        showAlert(alertEl, "Mobile number verified! You can now create your account.", "success");
      } catch (err) {
        showAlert(alertEl, err.message, "error");
      } finally {
        verifyOtpBtn.disabled = false;
        verifyOtpBtn.textContent = "Verify OTP";
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearAlert(alertEl);

      const name = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const phone = phoneInput.value.trim();
      const password = document.getElementById("reg-password").value;
      const confirm = document.getElementById("reg-confirm").value;
      const terms = document.getElementById("reg-terms").checked;

      if (!verifiedOtpToken || phone !== verifiedPhoneSnapshot) {
        return showAlert(
          alertEl,
          "Mobile OTP verification is mandatory. Click 'Send OTP' and verify your mobile number first.",
          "error"
        );
      }
      if (password !== confirm) {
        return showAlert(alertEl, "Passwords do not match. Please re-enter.", "error");
      }
      if (!terms) {
        return showAlert(alertEl, "Please accept the IMOVIES Premiere Terms to continue.", "error");
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Creating Premiere Pass...";
      try {
        await window.IMoviesAPI.register({
          name,
          email,
          phone,
          password,
          otpToken: verifiedOtpToken,
          otp: otpInput.value.trim(),
        });
        showAlert(alertEl, "Account created! Redirecting to movies...", "success");
        setTimeout(redirectAfterAuth, 550);
      } catch (err) {
        showAlert(alertEl, err.message, "error");
        submitBtn.disabled = false;
        submitBtn.textContent = "Create Premiere Account";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupPasswordToggles();
    setupStrengthMeter();
    initLoginForm();
    initRegisterForm();
  });
})();
