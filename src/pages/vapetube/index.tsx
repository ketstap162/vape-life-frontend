const VapeTube = () => {
  const paragraphs = Array.from({ length: 500 }, (_, i) => `Paragraph ${i + 1}: Watch videos, live streams, and discover content from creators around the vaping world.`);

  return (
    <div>
      <h1>VapeTube</h1>
      <p>Watch videos, live streams, and discover content from creators around the vaping world.</p>
      {paragraphs.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
};

export default VapeTube;
