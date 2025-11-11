export default function TaskexLogoDark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={640}
      height={280}
      viewBox="0 0 640 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="taskexTitle"
      {...props}
    >
      <title id="taskexTitle">Taskex Technologies Private Limited</title>

      <rect fill="#000" x="0" y="0" width="640" height="280" rx="16" />

      <g transform="translate(40,96)">
        <text
          fill="#fff"
          x="0"
          y="0"
          fontSize="72"
          fontFamily="Inter, Poppins, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight={700}
        >
          Taskex
        </text>

        <g transform="translate(370,-44)">
          <path
            fill="#00E0B8"
            d="M0 22a6 6 0 0 1 6-6h28v-28a6 6 0 0 1 12 0v40a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
          />
        </g>

        <g transform="translate(402,-64)">
          <path
            fill="#00E0B8"
            d="M0 22a6 6 0 0 1 6-6h20v-20a6 6 0 0 1 12 0v32a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
          />
        </g>

        <text
          fill="#00E0B8"
          x="2"
          y="44"
          fontSize="18"
          fontFamily="Inter, Poppins, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight={700}
          style={{ letterSpacing: "0.12em" }}
        >
          TECHNOLOGIES PRIVATE LIMITED
        </text>
      </g>
    </svg>
  );
}

