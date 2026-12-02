import { useEffect, useState } from 'react';
import logo from './assets/logo.svg';
import homeScreen from './assets/home-screen.png';
import transferScreen from './assets/transfer-screen.png';
import windowsIcon from './assets/windows.png';
import linuxIcon from './assets/linux.png';
import appleIcon from './assets/apple.png';
import { features, steps, REPO_URL, RELEASES_URL, RELEASES_API } from './Data/data.js'

const LATEST_RELEASES_PAGE = `${RELEASES_URL}/latest`;

function useLatestDownloads() {
  const [release, setRelease] = useState(null);

  useEffect(() => {
    let active = true;

    fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (!active) return;

        const assets = (data.assets || []).filter((asset) => asset.state === 'uploaded');
        const findAsset = (predicate) => assets.find(predicate)?.browser_download_url;
        const page = data.html_url || LATEST_RELEASES_PAGE;

        setRelease({
          tag: data.tag_name || null,
          url: page,
          // Prefer the Windows installer, then fall back to a portable .exe.
          windows:
            findAsset((asset) => /setup.*\.exe$/i.test(asset.name)) ||
            findAsset((asset) => /\.exe$/i.test(asset.name)) ||
            page,
          // Prefer the portable AppImage, then Debian / RPM packages.
          linux:
            findAsset((asset) => /\.AppImage$/i.test(asset.name)) ||
            findAsset((asset) => /\.(deb|rpm)$/i.test(asset.name)) ||
            page,
        });
      })
      .catch(() => {
        // If GitHub is unreachable or rate-limited, the buttons keep pointing
        // at the releases page, which always shows the newest release.
      });

    return () => {
      active = false;
    };
  }, []);

  return release;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17A10.9 10.9 0 0 1 12 6.06c.97 0 1.94.13 2.85.39 2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function Icon({ name }) {
  const paths = {
    offline: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M6 6l12 12" />
      </>
    ),
    discovery: (
      <>
        <circle cx="12" cy="12" r="2" />
        <path d="M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10" />
        <path d="M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16" />
      </>
    ),
    parallel: (
      <>
        <path d="M4 7h11M4 12h16M4 17h8" />
        <circle cx="19" cy="7" r="1.5" />
        <circle cx="16" cy="17" r="1.5" />
      </>
    ),
    secure: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" />
        <circle cx="12" cy="15" r="1" />
      </>
    ),
    limits: (
      <>
        <path d="M9 9 3.5 3.5M3.5 3.5H9M3.5 3.5V9" />
        <path d="m15 15 5.5 5.5M20.5 20.5H15M20.5 20.5V15" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    resilient: (
      <>
        <path d="M20 12a8 8 0 1 1-2.4-5.7" />
        <path d="M20 4v5h-5" />
        <path d="M12 8v4l2.5 1.5" />
      </>
    ),
  };

  return (
    <svg
      className="feature-icon"
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}


export default function App() {
  const release = useLatestDownloads();
  const windowsDownload = release?.windows || LATEST_RELEASES_PAGE;
  const linuxDownload = release?.linux || LATEST_RELEASES_PAGE;

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TranSends home">
          <img src={logo} alt="" />
          <span>TranSends.space</span>
        </a>
        <a
          className="github-link"
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="TranSends on GitHub"
          title="TranSends on GitHub"
        >
          <GitHubIcon />
        </a>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>Local file sharing across all your devices — fast, offline, and free.</h1>
            <p className="hero-subtitle">
              TranSends finds the other computers on your Wi-Fi, sends files straight between them,
              and copies every byte without uploading anything to the cloud.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#download">
                Download the app
              </a>
              <a className="button button-ghost" href={REPO_URL} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </div>
            <p className="hero-note">No account. No uploads. Just your network.</p>
          </div>

          <div className="hero-visual">
            <div className="radar" aria-hidden="true">
              <span className="radar-ring ring-one" />
              <span className="radar-ring ring-two" />
              <span className="radar-ring ring-three" />
              <span className="radar-ring ring-four" />
              <span className="radar-core" />
              <span className="radar-node node-windows">
                <img src={windowsIcon} alt="" />
              </span>
              <span className="radar-node node-linux">
                <img src={linuxIcon} alt="" />
              </span>
              <span className="radar-node node-apple">
                <img src={appleIcon} alt="" />
              </span>
            </div>
            <p className="radar-caption">Scanning local subspace for active endpoints…</p>
          </div>
        </section>

        <section className="section features" id="features">
          <div className="section-head">
            <h2>Why TranSends</h2>
            <p>A small desktop app that does one job without getting in your way.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature" key={feature.title}>
                <Icon name={feature.icon} />
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section how" id="how-it-works">
          <div className="section-head">
            <h2>How a transfer works</h2>
            <p>Four steps between picking a file and having it on the other machine.</p>
          </div>
          <ol className="step-list">
            {steps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section screenshots" id="screenshots">
          <div className="section-head">
            <h2>See it in action</h2>
            <p>Two views of the actual desktop app.</p>
          </div>
          <div className="screenshot-grid">
            <figure className="screenshot">
              <div className="screenshot-frame">
                <img src={homeScreen} alt="TranSends home screen showing nearby devices and a Scan Network button" />
              </div>
              <figcaption>Nearby devices — scan the network and pick a target.</figcaption>
            </figure>
            <figure className="screenshot">
              <div className="screenshot-frame">
                <img src={transferScreen} alt="TranSends transfer view where active file transfers are listed" />
              </div>
              <figcaption>Transfer view — where active file transfers appear.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section download" id="download">
          <div className="section-head download-head">
            <h2>Download TranSends</h2>
            <p>Pick your platform. Installers for Windows and Linux are ready; macOS is on the way.</p>
            <p className="release-note">
              {release?.tag ? (
                <>
                  Latest release:{' '}
                  <a href={release.url} target="_blank" rel="noreferrer">
                    {release.tag}
                  </a>
                </>
              ) : (
                <a href={RELEASES_URL} target="_blank" rel="noreferrer">
                  View all releases
                </a>
              )}
            </p>
          </div>
          <div className="platform-grid">
            <article className="platform">
              <img className="platform-icon" src={windowsIcon} alt="" />
              <h3>Windows</h3>
              <p>Setup installer and portable executable for Windows.</p>
              <a className="button button-primary" href={windowsDownload}>
                Download for Windows
              </a>
            </article>
            <article className="platform">
              <img className="platform-icon" src={linuxIcon} alt="" />
              <h3>Linux</h3>
              <p>Portable AppImage for Linux, with .deb and .rpm packages available.</p>
              <a className="button button-primary" href={linuxDownload}>
                Download for Linux
              </a>
            </article>
            <article className="platform platform-soon">
              <img className="platform-icon" src={appleIcon} alt="" />
              <h3>macOS</h3>
              <p>Universal builds for Intel and Apple silicon are being prepared.</p>
              <button className="button button-disabled" type="button" disabled>
                Coming Soon
              </button>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="TranSends home">
          <img src={logo} alt="" />
          <span>TranSends.space</span>
        </a>
        <p>© 2026 TranSends.space</p>
      </footer>
    </>
  );
}
