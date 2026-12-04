import { useState, type FormEvent } from "react";
import { authClient } from "./lib/auth-client";
import "./App.css";

type AuthMode = "signup" | "signin";
type AccountType = "buyer" | "seller";
type Feedback = { kind: "success" | "error"; text: string };

const countries = [
  "Pakistan",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Canada",
  "Australia",
  "Saudi Arabia",
  "Germany",
  "France",
  "India",
  "Turkey",
  "Other"
];

function App() {
  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [country, setCountry] = useState("Pakistan");
  const [accountType, setAccountType] = useState<AccountType>("buyer");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function openAuth(mode: AuthMode) {
    setAuthMode(mode);
    setFeedback(null);
    setPassword("");
    setConfirmPassword("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!authMode || submitting) return;

    if (authMode === "signup" && password !== confirmPassword) {
      setFeedback({
        kind: "error",
        text: "Passwords do not match."
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const result =
        authMode === "signup"
          ? await authClient.signUp.email({
              name: name.trim(),
              email: email.trim(),
              password,
              country,
              accountType
            })
          : await authClient.signIn.email({
              email: email.trim(),
              password
            });

      if (result.error) {
        throw new Error(result.error.message || "Authentication failed.");
      }

      setAuthMode(null);
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setFeedback({
        kind: "success",
        text:
          authMode === "signup"
            ? "Your MAVORIQ account has been created successfully."
            : "Welcome back to MAVORIQ."
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    try {
      const result = await authClient.signOut();

      if (result.error) {
        throw new Error(result.error.message || "Sign out failed.");
      }

      setFeedback({
        kind: "success",
        text: "You have signed out successfully."
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        text: error instanceof Error ? error.message : "Sign out failed."
      });
    }
  }

  return (
    <main className="mv-app" id="top">
      <header className="mv-header">
        <a className="mv-brand" href="#top">
          <span className="mv-brand-mark">M</span>
          <span className="mv-brand-name">MAVORIQ</span>
        </a>

        <nav className="mv-nav">
          <a href="#marketplace">Explore</a>
          <a href="#digital-projects">Digital Projects</a>
          <a href="#services">Services</a>
          <a href="#bookings">Bookings</a>
        </nav>

        <div className="mv-header-actions">
          <select
            className="mv-country"
            defaultValue="Worldwide"
            aria-label="Select marketplace"
          >
            <option value="Worldwide">◎ Worldwide</option>
            <option value="Pakistan">Pakistan</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="UAE">United Arab Emirates</option>
            <option value="Canada">Canada</option>
          </select>

          {session?.user ? (
            <>
              <span className="mv-user-name">
                {session.user.name || session.user.email}
              </span>
              <button
                className="mv-logout"
                type="button"
                onClick={() => void handleSignOut()}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                className="mv-login"
                type="button"
                disabled={sessionPending}
                onClick={() => openAuth("signin")}
              >
                Sign in
              </button>
              <button
                className="mv-join"
                type="button"
                onClick={() => openAuth("signup")}
              >
                Join MAVORIQ <span>↗</span>
              </button>
            </>
          )}
        </div>
      </header>

      {feedback && !authMode && (
        <div
          className={`mv-auth-notice mv-notice-${feedback.kind}`}
          role="status"
        >
          {feedback.text}
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setFeedback(null)}
          >
            ×
          </button>
        </div>
      )}

      <section className="mv-hero">
        <div className="mv-hero-content">
          <div className="mv-eyebrow">
            <span className="mv-eyebrow-dot"></span>
            A WORLDWIDE MARKETPLACE
          </div>

          <h1>
            Your next big
            <br />
            opportunity
            <br />
            <span>starts here.</span>
          </h1>

          <p className="mv-hero-description">
            Discover digital projects, connect with talented people
            and find services worth exploring — all in one place.
          </p>

          <div className="mv-hero-buttons">
            <a className="mv-primary-button" href="#marketplace">
              Explore marketplace <span>↗</span>
            </a>
            <button
              className="mv-secondary-button"
              type="button"
              onClick={() => openAuth("signup")}
            >
              Discover MAVORIQ
            </button>
          </div>

          <div className="mv-hero-note">
            <span className="mv-note-icon">✦</span>
            One world. Many opportunities.
          </div>
        </div>

        <div className="mv-hero-visual">
          <div className="mv-visual-glow"></div>

          <div className="mv-preview-top">
            <div>
              <span className="mv-preview-label">THE MAVORIQ EXPERIENCE</span>
              <h3>Explore what's possible.</h3>
            </div>
            <span className="mv-preview-icon">✳</span>
          </div>

          <div className="mv-preview-card mv-preview-project">
            <div className="mv-project-art">
              <span className="mv-art-circle"></span>
              <span className="mv-art-square"></span>
              <span className="mv-art-line"></span>
              <span className="mv-art-small-circle"></span>
            </div>
            <div className="mv-preview-info">
              <div>
                <span className="mv-card-category">DIGITAL PROJECTS</span>
                <h4>Ready-made creations</h4>
              </div>
              <span className="mv-card-arrow">↗</span>
            </div>
          </div>

          <div className="mv-preview-bottom">
            <div className="mv-small-preview mv-service-preview">
              <div className="mv-small-icon">✧</div>
              <span className="mv-card-category">FREELANCE SERVICES</span>
              <h4>Work with talent</h4>
              <span className="mv-small-arrow">↗</span>
            </div>

            <div className="mv-small-preview mv-booking-preview">
              <div className="mv-small-icon">▦</div>
              <span className="mv-card-category">ONLINE BOOKINGS</span>
              <h4>Book what you need</h4>
              <span className="mv-small-arrow">↗</span>
            </div>
          </div>

          <div className="mv-floating-tag">
            <span className="mv-floating-dot"></span>
            Opportunities without borders
          </div>
        </div>
      </section>

      <section className="mv-marketplace-section" id="marketplace">
        <div className="mv-section-heading">
          <div>
            <span className="mv-section-label">EXPLORE MAVORIQ</span>
            <h2>
              One platform.
              <br />
              <span>Many possibilities.</span>
            </h2>
          </div>
          <p>
            Find the right opportunity, discover something new
            or bring your own work to the world.
          </p>
        </div>

        <div className="mv-category-grid">
          <article
            className="mv-category-card mv-category-digital"
            id="digital-projects"
          >
            <div className="mv-category-top">
              <span className="mv-category-number">01 / DIGITAL MARKETPLACE</span>
              <span className="mv-category-icon">◇</span>
            </div>
            <h3>Digital Projects</h3>
            <p>
              Discover ready-made websites, applications, source code,
              3D models, templates and creative digital products.
            </p>
            <span className="mv-category-link">
              Explore digital projects <span>↗</span>
            </span>
            <div className="mv-category-decoration mv-decoration-digital">
              <span></span><span></span><span></span>
            </div>
          </article>

          <article
            className="mv-category-card mv-category-services"
            id="services"
          >
            <div className="mv-category-top">
              <span className="mv-category-number">02 / FREELANCE MARKETPLACE</span>
              <span className="mv-category-icon">✧</span>
            </div>
            <h3>Freelance Services</h3>
            <p>
              Connect with independent creators and professionals
              offering services and custom project work.
            </p>
            <span className="mv-category-link">
              Explore services <span>↗</span>
            </span>
            <div className="mv-category-decoration mv-decoration-services">
              <span></span><span></span><span></span>
            </div>
          </article>

          <article
            className="mv-category-card mv-category-bookings"
            id="bookings"
          >
            <div className="mv-category-top">
              <span className="mv-category-number">03 / BOOKING MARKETPLACE</span>
              <span className="mv-category-icon">▦</span>
            </div>
            <h3>Online Bookings</h3>
            <p>
              Discover and book available services directly from
              providers. Buyers and sellers coordinate the service.
            </p>
            <span className="mv-category-link">
              Explore bookings <span>↗</span>
            </span>
            <div className="mv-category-decoration mv-decoration-bookings">
              <span></span><span></span><span></span>
            </div>
          </article>
        </div>
      </section>

      <section className="mv-global-section">
        <div className="mv-global-symbol">◎</div>
        <div>
          <span className="mv-section-label">A WORLD WITHOUT BORDERS</span>
          <h2>
            Opportunities know
            <br />
            <span>no boundaries.</span>
          </h2>
          <p>
            MAVORIQ is being designed for a global community,
            with a marketplace experience shaped around your country.
          </p>
        </div>
        <div className="mv-global-decoration">M</div>
      </section>

      <footer className="mv-footer" id="join">
        <a className="mv-brand" href="#top">
          <span className="mv-brand-mark">M</span>
          <span className="mv-brand-name">MAVORIQ</span>
        </a>
        <p>One world. Many opportunities.</p>
        <span className="mv-footer-copy">© MAVORIQ</span>
      </footer>

      {authMode && !session?.user && (
        <div
          className="mv-auth-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setAuthMode(null);
              setFeedback(null);
            }
          }}
        >
          <section
            className="mv-auth-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mv-auth-title"
          >
            <div className="mv-auth-heading">
              <a className="mv-brand" href="#top">
                <span className="mv-brand-mark">M</span>
                <span className="mv-brand-name">MAVORIQ</span>
              </a>
              <button
                className="mv-auth-close"
                type="button"
                aria-label="Close"
                onClick={() => {
                  setAuthMode(null);
                  setFeedback(null);
                }}
              >
                ×
              </button>
            </div>

            <span className="mv-section-label">
              {authMode === "signup" ? "JOIN THE GLOBAL COMMUNITY" : "WELCOME BACK"}
            </span>
            <h2 id="mv-auth-title">
              {authMode === "signup" ? "Create your account." : "Sign in to MAVORIQ."}
            </h2>
            <p className="mv-auth-description">
              {authMode === "signup"
                ? "Start discovering opportunities around the world."
                : "Continue where your opportunities begin."}
            </p>

            <form className="mv-auth-form" onSubmit={handleSubmit}>
              {authMode === "signup" && (
                <>
                  <label className="mv-auth-field">
                    Full name
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      minLength={2}
                      maxLength={80}
                      required
                    />
                  </label>
                </>
              )}

              <label className="mv-auth-field">
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="mv-auth-field">
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete={authMode === "signup" ? "new-password" : "current-password"}
                  minLength={8}
                  maxLength={128}
                  required
                />
              </label>

              {authMode === "signup" && (
                <>
                  <label className="mv-auth-field">
                    Confirm password
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      placeholder="Enter password again"
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={128}
                      required
                    />
                  </label>

                  <label className="mv-auth-field">
                    Your country
                    <select
                      value={country}
                      onChange={(event) => setCountry(event.target.value)}
                      required
                    >
                      {countries.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </label>

                  <label className="mv-auth-field">
                    I want to join as
                    <select
                      value={accountType}
                      onChange={(event) =>
                        setAccountType(event.target.value as AccountType)
                      }
                      required
                    >
                      <option value="buyer">Buyer — I want to explore and purchase</option>
                      <option value="seller">Seller — I want to offer my work</option>
                    </select>
                  </label>
                </>
              )}

              {feedback?.kind === "error" && (
                <div className="mv-auth-message mv-auth-error" role="alert">
                  {feedback.text}
                </div>
              )}

              <button
                className="mv-auth-submit"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Please wait..."
                  : authMode === "signup"
                    ? "Create MAVORIQ account"
                    : "Sign in"}
                {!submitting && <span>↗</span>}
              </button>
            </form>

            <div className="mv-auth-switch">
              {authMode === "signup"
                ? "Already have an account?"
                : "New to MAVORIQ?"}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "signup" ? "signin" : "signup");
                  setFeedback(null);
                  setPassword("");
                  setConfirmPassword("");
                }}
              >
                {authMode === "signup" ? "Sign in" : "Create account"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
