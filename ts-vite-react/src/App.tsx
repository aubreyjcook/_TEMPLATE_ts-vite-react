import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

const linkClasses =
  'flex items-center gap-2 rounded-md bg-social-bg px-3 py-1.5 text-base text-text-h transition-shadow duration-300 hover:shadow-hover'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1126px] flex-col border-x border-border text-center">
      <section className="flex grow flex-col items-center justify-center gap-[25px] max-lg:gap-[18px] max-lg:px-5 max-lg:pb-6 max-lg:pt-8">
        <div className="relative">
          <img
            src={heroImg}
            className="relative z-0"
            width="170"
            height="179"
            alt=""
          />
          <img
            src={reactLogo}
            className="absolute inset-x-0 top-[34px] z-[1] mx-auto h-7 [transform:perspective(2000px)_rotateZ(300deg)_rotateX(44deg)_rotateY(39deg)_scale(1.4)]"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="absolute inset-x-0 top-[107px] z-0 mx-auto h-[26px] w-auto [transform:perspective(2000px)_rotateZ(300deg)_rotateX(40deg)_rotateY(39deg)_scale(0.8)]"
            alt="Vite logo"
          />
        </div>

        <div>
          <h1 className="my-8 max-lg:my-5">Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>

        <button
          type="button"
          className="mb-6 inline-flex cursor-pointer rounded-[5px] border-2 border-transparent bg-accent-bg px-2.5 py-[5px] font-mono text-base text-accent transition-[border-color] duration-300 hover:border-accent-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="relative w-full before:absolute before:top-[-4.5px] before:left-0 before:border-[5px] before:border-transparent before:border-l-border before:content-[''] after:absolute after:top-[-4.5px] after:right-0 after:border-[5px] after:border-transparent after:border-r-border after:content-['']" />

      <section className="flex flex-col border-t border-border text-left max-lg:text-center lg:flex-row">
        <div className="flex-1 border-border max-lg:border-b max-lg:px-5 max-lg:py-6 lg:border-r lg:p-8">
          <svg
            className="mb-4 h-[22px] w-[22px]"
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul className="mt-8 flex list-none flex-wrap gap-2 p-0 max-lg:mt-5 max-lg:justify-center">
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={`${linkClasses} max-lg:w-full max-lg:justify-center`}
                href="https://vite.dev/"
                target="_blank"
              >
                <img className="h-[18px]" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={`${linkClasses} max-lg:w-full max-lg:justify-center`}
                href="https://react.dev/"
                target="_blank"
              >
                <img className="h-[18px] w-[18px]" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>

        <div className="flex-1 max-lg:px-5 max-lg:py-6 lg:p-8">
          <svg
            className="mb-4 h-[22px] w-[22px]"
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul className="mt-8 flex list-none flex-wrap gap-2 p-0 max-lg:mt-5 max-lg:justify-center">
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={linkClasses}
                href="https://github.com/vitejs/vite"
                target="_blank"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={linkClasses}
                href="https://chat.vite.dev/"
                target="_blank"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={linkClasses}
                href="https://x.com/vite_js"
                target="_blank"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li className="max-lg:flex-[1_1_calc(50%_-_8px)]">
              <a
                className={linkClasses}
                href="https://bsky.app/profile/vite.dev"
                target="_blank"
              >
                <svg
                  className="h-[18px] w-[18px] dark:invert dark:brightness-200"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="h-[88px] border-t border-border max-lg:h-12" />
    </div>
  )
}

export default App
