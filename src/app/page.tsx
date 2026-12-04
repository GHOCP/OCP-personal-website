import Link from "next/link";

export default function Home() {
  return (
    <main className="responsive-padding-1 h-full">
      <section className="relative grid-system">
        {/* Title */}
        {/* <header
          className="
            col-start-1 col-span-2 row-start-1 row-span-1
            text-black page-title-font text-[55px] leading-[60px] md:text-[55px] md:leading-[60px] lg:text-[60px] lg:leanding-[80px] 2xl:text-[80px] 2xl:leading-[100px] 3xl:text-[80px] 3xl:leading-[100px] z-10"
        >
          <h1>Ouchngpui</h1>
        </header> */}

        {/* Research */}
        <div
          className="
            relative
            group cursor-pointer transition-all duration-200 hover:-translate-y-2
            col-start-1 col-span-1 row-start-2 row-span-1
            md:col-start-1 md:col-span-1 md:row-start-1 md:row-span-1
            lg:col-start-1 lg:col-span-1 lg:row-start-1 lg:row-span-1
            2xl:col-start-7 2xl:col-span-1 2xl:row-start-1 2xl:row-span-2
            z-10"
          // flex items-center justify-center
        >
          <Link href="/research" style={{ color: "var(--main-research)" }}>
            <svg
              className="
                w-99/100 h-99/100 object-contain
                transition-all duration-500 ease-out
                group-hover:scale-105
                group-hover:-translate-y-2
                group-hover:translate-x-2"
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M68 54.3438L117.172 5.17187L122.828 10.8282L73.6562 60H128V68H68V128H60V73.6562L10.8282 122.828L5.17187 117.172L54.3438 68H0V60H60V0H68V54.3438Z"
                fill="currentColor"
              />
            </svg>
          </Link>
        </div>

        {/* Writings */}
        <div
          className="
            relative group cursor-pointer transition-all duration-200 hover:-translate-y-2
            col-start-2 col-span-1 row-start-2 row-span-1
            md:col-start-2 md:col-span-1 md:row-start-1 md:row-span-1
            lg:col-start-2 lg:col-span-1 lg:row-start-1 lg:row-span-1
            2xl:col-start-6 2xl:col-span-1 2xl:row-start-1 2xl:row-span-2
            3xl:col-start-6 3xl:col-span-1 3xl:row-start-1 3xl:row-span-2
            z-10"
        >
          <Link href="/writings" style={{ color: "var(--main-writings)" }}>
            <svg
              className="
                w-99/100 h-99/100 object-contain
                transition-all duration-500 ease-out
                group-hover:scale-105
                group-hover:-translate-y-2
                group-hover:translate-x-2"
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M128 128H72V120H128V128ZM56 112H0V104H56V112ZM128 76H72V68H128V76ZM56 60H0V52H56V60ZM128 24H72V16H128V24ZM56 8H0V0H56V8Z"
                fill="currentColor"
              />
            </svg>
          </Link>
        </div>

        {/* Design */}
        <div
          className="
            relative
            group cursor-pointer transition-all duration-200 hover:-translate-y-2
            col-start-1 col-span-1 row-start-3 row-span-1
            md:col-start-3 md:col-span-1 md:row-start-1 md:row-span-1
            lg:col-start-3 lg:col-span-1 lg:row-start-1 lg:row-span-1
            2xl:col-start-7 2xl:col-span-1 2xl:row-start-3 2xl:row-span-2
            z-10"
        >
          <Link href="/design" style={{ color: "var(--main-design)" }}>
            <svg
              className="
                w-99/100 h-99/100 object-contains
                transition-all duration-500 ease-out
                group-hover:scale-105
                group-hover:-translate-y-2
                group-hover:translate-x-2"
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M74.866 0C95.555 0 114.287 8.42391 127.833 22.0272L125.312 24.5554L122.792 27.0765C110.528 14.7616 93.5856 7.15152 74.866 7.15152C41.9232 7.15152 14.4828 30.741 8.39733 61.9961C20.8653 37.9139 45.9424 21.4545 74.866 21.4545C95.555 21.4545 114.287 29.8785 127.833 43.4817L125.312 46.0099L122.792 48.5311C110.528 36.2162 93.5856 28.6061 74.866 28.6061C41.9232 28.6061 14.4828 52.1955 8.39733 83.4503C20.8653 59.3685 45.9424 42.9091 74.866 42.9091C95.555 42.9091 114.287 51.333 127.833 64.9363L125.312 67.4644L122.792 69.9856C110.528 57.6707 93.5856 50.0606 74.866 50.0606C37.4564 50.0606 7.1301 80.4781 7.1301 118H0C0 110.543 1.1013 103.345 3.11942 96.5455H0C0 89.0886 1.1013 81.8906 3.11942 75.0909H0C0 33.6194 33.5186 0 74.866 0Z"
                fill="currentColor"
              />
            </svg>
          </Link>
        </div>

        {/* Photos */}
        <div
          className="
            relative
            group cursor-pointer transition-all duration-200 hover:-translate-y-2 
            col-start-2 col-span-1 row-start-3 row-span-1
            md:col-start-4 md:col-span-1 md:row-start-1 md:row-span-1
            lg:col-start-4 lg:col-span-1 lg:row-start-1 lg:row-span-1
            2xl:col-start-6 2xl:col-span-1 2xl:row-start-3 2xl:row-span-2
            z-10"
        >
          <Link href="/photos" style={{ color: "var(--main-photos)" }}>
            <svg
              className="
                w-99/100 h-99/100 object-contain
                transition-all duration-500 ease-out
                group-hover:scale-105
                group-hover:-translate-y-2
                group-hover:translate-x-2"
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M29.0386 23.5865C38.4965 15.3879 50.8335 10.4211 64.3346 10.4211C94.1084 10.4211 118.245 34.5506 118.245 64.3159C118.245 77.7624 113.305 90.0473 105.158 99.4887L128.962 121.962L123.668 127.556L99.7208 104.947C90.2499 113.197 77.8829 118.21 64.3346 118.21C34.5606 118.21 10.4242 94.081 10.4242 64.3159C10.4242 50.8187 15.3924 38.4853 23.5933 29.0301L0 5.44361L5.4452 0L29.0386 23.5865ZM64.3346 18.1204C38.8141 18.1204 18.1257 38.8028 18.1257 64.3159C18.1257 89.8287 38.8141 110.511 64.3346 110.511C89.8549 110.511 110.543 89.8287 110.543 64.3159C110.543 38.8028 89.8549 18.1204 64.3346 18.1204ZM64.3346 41.2181C77.095 41.2181 87.4389 51.5593 87.4389 64.3159C87.4389 77.0726 77.095 87.4134 64.3346 87.4134C51.5743 87.4134 41.2301 77.0726 41.2301 64.3159C41.2301 51.5593 51.5743 41.2181 64.3346 41.2181ZM64.3346 48.9174C55.8277 48.9174 48.9316 55.8115 48.9316 64.3159C48.9316 72.8202 55.8277 79.7142 64.3346 79.7142C72.8414 79.7142 79.7374 72.8202 79.7374 64.3159C79.7374 55.8115 72.8414 48.9174 64.3346 48.9174Z"
                fill="currentColor"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Words */}
      <div
        className="

          text-black page-home-big-text opacity-5 absolute
          text-[24px] leading-[30px]
          lg:text-[48px] lg:leading-[48px]
          left-2 right-2 w-auto top-[calc(var(--page-pt)+3*(130px+30px))]
          lg:top-2 lg:right-2 lg:left-[calc(80px+((100vw-240px-168px)/8*4)+(24px*4))]"
      >
        <p>
          The new epoch calls for a more humane society, one that defies the
          mechanization of corporal nature and blind, arrogant agency. New human
          beings search for both deep contemplation and fleshly sensation of
          dynamics. Establishing the unity between understanding the world and
          free self-expression through every possible form is what makes a world
          of Equality. &quot;Equality,&quot; someone spoke the word. We must be
          better through creation. That’s the only answer.
        </p>
      </div>

      {/* Logo */}
      <svg
        width="165"
        height="174"
        viewBox="0 0 165 174"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="
          absolute
          top-0 left-0
          lg:bottom-20 lg:left-2"
      >
        <path
          d="M165 0V130.5L104.211 174H0V34.8L60.7895 0H165ZM34.7368 80.475C55.1205 80.475 71.6447 97.0294 71.6447 117.45C71.6447 137.871 55.1205 154.425 34.7368 154.425V158.775C57.5186 158.775 75.9868 140.274 75.9868 117.45C75.9868 94.6264 57.5186 76.125 34.7368 76.125V80.475ZM102.039 104.4C102.039 120.016 114.676 132.675 130.263 132.675C145.85 132.675 158.487 120.016 158.487 104.4H154.145C154.145 117.614 143.453 128.325 130.263 128.325C117.074 128.325 106.382 117.614 106.382 104.4H102.039ZM141.754 84.1878L154.78 97.2382L157.851 94.1618L144.825 81.1122L141.754 84.1878ZM95.5263 6.525C46.3657 6.525 6.51316 46.45 6.51316 95.7H10.8553C10.8553 48.8524 48.7638 10.875 95.5263 10.875C118.927 10.875 140.106 20.3858 155.433 35.76L158.504 32.6845C142.395 16.5269 120.125 6.525 95.5263 6.525ZM130.263 52.2C120.671 52.2 112.895 59.9902 112.895 69.6C112.895 79.2098 120.671 87 130.263 87C139.856 87 147.632 79.2098 147.632 69.6C147.632 59.9902 139.856 52.2 130.263 52.2ZM130.263 56.55C137.457 56.55 143.289 62.3927 143.289 69.6C143.289 76.8073 137.457 82.65 130.263 82.65C123.069 82.65 117.237 76.8073 117.237 69.6C117.237 62.3927 123.069 56.55 130.263 56.55ZM130.263 60.9C125.467 60.9 121.579 64.7952 121.579 69.6C121.579 74.4049 125.467 78.3 130.263 78.3C135.059 78.3 138.947 74.4049 138.947 69.6C138.947 64.7952 135.059 60.9 130.263 60.9ZM130.263 65.25C132.661 65.25 134.605 67.1976 134.605 69.6C134.605 72.0024 132.661 73.95 130.263 73.95C127.865 73.95 125.921 72.0024 125.921 69.6C125.921 67.1976 127.865 65.25 130.263 65.25ZM102.675 45.0378L115.701 58.0878L118.772 55.0122L105.746 41.9622L102.675 45.0378Z"
          // fill="#03002D"
          fill="#000000"
        />
      </svg>
    </main>
  );
}
