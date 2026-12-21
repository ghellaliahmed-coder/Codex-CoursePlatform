// Student sign-up and sign-in.
// Demo only: accounts are saved in this browser (localStorage), not on a server.
const STUDENTS_KEY = "codexStudents";
const SESSION_KEY = "codexSession";

const getStudents = () => JSON.parse(localStorage.getItem(STUDENTS_KEY) || "[]");
const findStudent = email => getStudents().find(s => s.email === email);
const normalizeEmail = email => email.trim().toLowerCase();

// Passwords are saved as a salted hash, never as plain text.
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100000 }, key, 256
  );
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}

// Each rule returns an error message, or "" when the value is valid.
const required = label => value => value.trim() ? "" : `${label} is required.`;

function checkEmail(value) {
  if (!value.trim()) return "Email address is required.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address, like name@example.com.";
}

function checkPhone(value) {
  if (!value.trim()) return "Phone number is required.";
  const digits = value.replace(/\D/g, "").length;
  return /^\+?[\d\s()-]+$/.test(value.trim()) && digits >= 7 && digits <= 15
    ? "" : "Enter a valid phone number (7 to 15 digits).";
}

const signUpRules = {
  fullName: required("Full name"),
  phone: checkPhone,
  email: value => checkEmail(value) ||
    (findStudent(normalizeEmail(value)) ? "This email is already registered. Try signing in." : ""),
  university: required("University name"),
  major: required("Major / specialization"),
  password: value => value.length >= 8 ? "" : "Password must be at least 8 characters.",
  confirmPassword: (value, form) => {
    if (!value) return "Please confirm your password.";
    return value === form.elements.password.value ? "" : "Passwords do not match.";
  }
};

const signInRules = {
  email: checkEmail,
  password: value => value ? "" : "Password is required."
};

function validateField(form, rules, name) {
  const field = form.elements[name];
  const error = rules[name](field.value, form);
  document.getElementById(`${name}-error`).textContent = error;
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

function showMessage(text, isError) {
  const message = document.getElementById("form-message");
  message.textContent = text;
  message.classList.toggle("is-error", isError);
  message.hidden = false;
}

function setupForm(form, rules, onValid) {
  const names = Object.keys(rules);
  const button = form.querySelector("button[type=submit]");

  // Once a field has been checked, update its error while the student types.
  form.addEventListener("input", e => {
    if (e.target.hasAttribute("aria-invalid")) validateField(form, rules, e.target.name);
    const confirm = form.elements.confirmPassword;
    if (e.target.name === "password" && confirm?.hasAttribute("aria-invalid")) {
      validateField(form, rules, "confirmPassword");
    }
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const invalid = names.filter(name => !validateField(form, rules, name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }
    button.disabled = true;
    try {
      await onValid(form);
    } catch (error) {
      console.error(error);
      showMessage("Something went wrong in this browser. Please try again.", true);
    } finally {
      button.disabled = false;
    }
  });
}

async function signUp(form) {
  const value = name => form.elements[name].value.trim();
  const salt = crypto.randomUUID();
  const student = {
    fullName: value("fullName"),
    phone: value("phone"),
    email: normalizeEmail(value("email")),
    university: value("university"),
    major: value("major"),
    salt,
    passwordHash: await hashPassword(form.elements.password.value, salt)
  };
  localStorage.setItem(STUDENTS_KEY, JSON.stringify([...getStudents(), student]));
  location.href = "signin.html?registered=1";
}

async function signIn(form) {
  const student = findStudent(normalizeEmail(form.elements.email.value));
  const valid = student &&
    await hashPassword(form.elements.password.value, student.salt) === student.passwordHash;
  if (!valid) {
    showMessage("Incorrect email or password.", true);
    return;
  }
  localStorage.setItem(SESSION_KEY, student.email);
  location.href = "index.html";
}

// Replace the navbar links with the student's first name and a Sign out button.
function showSignedInNav(student) {
  const name = document.createElement("span");
  name.className = "nav-user";
  name.textContent = `Hi, ${student.fullName.split(/\s+/)[0]}`;

  const signOut = document.createElement("button");
  signOut.type = "button";
  signOut.className = "nav-link nav-signout";
  signOut.textContent = "Sign out";
  signOut.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    location.reload();
  });

  document.getElementById("nav-auth").replaceChildren(name, signOut);
}

const signUpForm = document.getElementById("signup-form");
const signInForm = document.getElementById("signin-form");
const currentStudent = findStudent(localStorage.getItem(SESSION_KEY));

if (currentStudent) showSignedInNav(currentStudent);
if (signUpForm) setupForm(signUpForm, signUpRules, signUp);
if (signInForm) {
  setupForm(signInForm, signInRules, signIn);
  if (new URLSearchParams(location.search).has("registered")) {
    showMessage("Account created. Sign in to continue.", false);
  }
}
