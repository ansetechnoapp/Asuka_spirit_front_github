export function pixelSnappedCenterStyle(maxWidth: number) {
  const width = `round(down, min(100%, ${maxWidth}px), 1px)`;
  const margin = `calc((100% - ${width}) / 2)`;

  return {
    width,
    left: `calc(round(nearest, ${margin}, 1px) - ${margin})`,
  };
}
