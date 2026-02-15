export const createGhostElement = (
  e: React.DragEvent<HTMLDivElement>,
  tag: string
) => {
  const ghost = document.createElement("div");

  ghost.innerText = tag;

  Object.assign(ghost.style, {
    position: "absolute",
    top: "-9999px",
    left: "-9999px",
    padding: "14px 20px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)", // soft indigo → violet
    color: "#fff",
    fontSize: "20px",
    fontWeight: "700",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont",
    borderRadius: "2px", // pill shape
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)",
    pointerEvents: "none",
    whiteSpace: "nowrap",
  });

  document.body.appendChild(ghost);

  // Center the drag image under the cursor
  const { width, height } = ghost.getBoundingClientRect();
  e.dataTransfer.setDragImage(ghost, width / 2, height / 2);

  // Clean up immediately after
  requestAnimationFrame(() => {
    document.body.removeChild(ghost);
  });
};
