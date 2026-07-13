export default function CheckeredFlag({ team = "mercedes" }) {
  return (
    <div
      className="checkered-flag pointer-events-none absolute inset-0"
      style={{
        background: team === "redbull"
          ? `repeating-linear-gradient(45deg, #0600EF 0px, #0600EF 20px, rgba(255, 234, 0, 0.15) 20px, rgba(255, 234, 0, 0.15) 40px)`
          : team === "ferrari"
          ? `repeating-linear-gradient(45deg, #8B0000 0px, #8B0000 20px, rgba(255, 215, 0, 0.15) 20px, rgba(255, 215, 0, 0.15) 40px)`
          : `repeating-linear-gradient(45deg, #000 0px, #000 20px, rgba(0, 210, 190, 0.15) 20px, rgba(0, 210, 190, 0.15) 40px)`,
      }}
    />
  );
}



