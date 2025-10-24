import '../bubble/bubble.scss'; // You'll need to create this CSS file

const Bubble = () => {
  // Generate 50 bubbles
  const bubbles = Array.from({ length: 50 }, (_, i) => i);

  return (
    <div className="bubbles">
      {bubbles.map((index) => (
        <span key={index} className="bubble"></span>
      ))}
    </div>
  );
};

export default Bubble;