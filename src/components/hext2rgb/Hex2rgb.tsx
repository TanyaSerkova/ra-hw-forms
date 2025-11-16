import React, { useState } from "react";
import './Hex2rgb.css';

function Hex2rgb() {
    const [form, setForm] = useState({ hex: "#34495e", rgb: "rgb(52, 73, 94)" });

  const hexToRgb = (hex) => {
    hex = hex.replace(/^#/, '');

    if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
        return 'Ошибка!';
      }

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleHexChange = (event) => {
    const newHex = event.target.value;
    const newRgb = hexToRgb(newHex);

    setForm({ hex: newHex, rgb: newRgb });
  };

  const isInvalidHex = form.rgb === 'Ошибка!';

  const figureStyle = {
    backgroundColor: isInvalidHex ? 'white' : form.hex
  };

    return(
        <div className="hex2rgb-container" style={figureStyle}>
            <form className="hex2rgb-form" onSubmit={(e) => e.preventDefault()}>
                <input className="hex-string hex2rgb-field" type="text" value={form.hex} onChange={handleHexChange}/>
                <div className="rgb-string hex2rgb-field">{ form.rgb }</div>
            </form>
        </div>
    )
}

export default Hex2rgb;