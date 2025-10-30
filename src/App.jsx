import React, { useRef, useEffect } from "react";

export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let stars = Array.from({ length: 120 }, () => {
      const colorType = Math.random();
      let color, shadowColor;
      if (colorType < 0.2) {
        // 20% gold stars
        color = "#FFD700";
        shadowColor = "#FFD700";
      } else if (colorType < 0.5) {
        // 30% brightest white
        color = "#fff";
        shadowColor = "#fff";
      } else {
        // 50% normal white
        color = "#e0e0e0";
        shadowColor = "#fff";
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.0 + 0.1, // smaller stars
        speed: Math.random() * 1.5 + 1.5,
        color,
        shadowColor
      };
    });

    function drawStar(cx, cy, spikes, outerRadius, innerRadius, color, shadowColor) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      let step = Math.PI / spikes;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;
        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.shadowColor = shadowColor;
      ctx.shadowBlur = 16;
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let star of stars) {
        drawStar(star.x, star.y, 5, star.r * 2, star.r, star.color, star.shadowColor);
      }
    }

    function update() {
      for (let star of stars) {
        star.y += star.speed;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
          star.r = Math.random() * 2.0 + 0.1;
          star.speed = Math.random() * 1.5 + 1.5;
          // reassign color and shadowColor
          const colorType = Math.random();
          if (colorType < 0.2) {
            star.color = "#FFD700";
            star.shadowColor = "#FFD700";
          } else if (colorType < 0.5) {
            star.color = "#fff";
            star.shadowColor = "#fff";
          } else {
            star.color = "#e0e0e0";
            star.shadowColor = "#fff";
          }
        }
      }
    }

    function animate() {
      update();
      draw();
      requestAnimationFrame(animate);
    }

    animate();

    function handleResize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="star-bg-root">
      <canvas ref={canvasRef} className="star-bg-canvas" />
      <div className="star-bg-center">
    </div>
    </div>
  );
}
