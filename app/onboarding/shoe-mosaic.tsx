const rows = [
  [0, 1, 2, 3],
  [1, 4, 5],
  [2, 3, 5, 0],
] as const;

export function ShoeMosaic() {
  return (
    <div className="shoe-mosaic relative shrink-0 overflow-hidden" aria-hidden="true">
      {rows.map((row, index) => (
        <div className={"shoe-row shoe-row-" + (index + 1)} key={index}>
          {row.map((shoe, column) => (
            // Already resized and compressed at build time. No image optimizer round trip.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={column}
              className="shoe-tile block shrink-0"
              src={"/generated/onboarding/shoe-" + shoe + "-128.webp"}
              srcSet={[128, 256, 384].map(size => "/generated/onboarding/shoe-" + shoe + "-" + size + ".webp " + size + "w").join(", ")}
              sizes="128px"
              width={128}
              height={128}
              alt=""
              decoding="async"
              fetchPriority={index === 0 && column === 1 ? "high" : undefined}
            />
          ))}
        </div>
      ))}
      <div className="shoe-mosaic-fade pointer-events-none absolute inset-x-0 bottom-0" />
    </div>
  );
}
