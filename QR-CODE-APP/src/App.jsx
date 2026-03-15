import QRCode from "react-qrcode-logo";
import { useRef, useState } from "react";

const App = () => {
  const [qrCodeValue, setQrCodeValue] = useState();
  const [qrCodeECL, setQrCodECL] = useState("M");
  const [qrbgColor, setQrBgcolor] = useState("#ddd");
  const [qrbgfrColor, setQrBgfrcolor] = useState("#000");
  const [qrStyle, setqrStyle] = useState("fluid");
  const [eyeRadius, seteyeRadius] = useState(0);
  const [imageURL, setImageURL] = useState(null);


  const handleUpload=(e)=>{
    const file=e.target.files[0]
    if(!file) return 

    const reader=new FileReader()
    reader.onloadend=()=>{
      setImageURL(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const qrcode=useRef(null)
  const downloadQR=()=>{
    qrcode.current.download('png','Qrcode')
  }

  return (
    <div>
      <div className="flex flex-col gap-3 w-[300px]">
        <input
          onChange={(e) => {
            setQrCodeValue(e.target.value);
          }}
          type="text"
          placeholder="Enter your URL"
          className="bg-gray-100 px-5 py-3 outline-none"
          value={qrCodeValue}
        />
        <select
          onChange={(e) => {
            setQrCodECL(e.target.value);
          }}
          value={qrCodeECL}
          className="bg-gray-100 px-5 py-3 outline-none"
        >
          <option value="L">L</option>
          <option value="M">M</option>
          <option value="Q">Q</option>
          <option value="H">H</option>
        </select>
        <div className="flex gap-2 items-center">
          <label htmlFor="">Select Background Color</label>
          <input
            type="color"
            value={qrbgColor}
            onChange={(e) => setQrBgcolor(e.target.value)}
          />
        </div>
        <div className="flex gap-2 items-center">
          <label htmlFor="">Select Foreground Color</label>
          <input
            type="color"
            value={qrbgfrColor}
            onChange={(e) => setQrBgfrcolor(e.target.value)}
          />
        </div>
        <label htmlFor="">Select QR Code style</label>
        <select
          onChange={(e) => {
            setqrStyle(e.target.value);
          }}
          value={qrStyle}
          className="bg-gray-100 px-5 py-3 outline-none w-40"
        >
          <option value="fluid">Fluid</option>
          <option value="dots">Dots</option>
          <option value="squares">Squares</option>
        </select>
        <label htmlFor="">Select QR Code style</label>
        <input
          onChange={(e) => {
            seteyeRadius(Number(e.target.value));
          }}
          value={eyeRadius}
          type="range"
          min={0}
          max={50}
        />
        <input type="file" onChange={handleUpload}/>
      <button onClick={downloadQR} className="px-5 py-3 rounded-2xl bg-blue-700 text-white cursor-pointer">Download</button>
      </div>

      <QRCode
      ref={qrcode}
        value={qrCodeValue}
        ecLevel={qrCodeECL}
        size={200}
        bgColor={qrbgColor}
        fgColor={qrbgfrColor}
        logoImage={imageURL}
        logoHeight={50}
        logoWidth={50}
        qrStyle={qrStyle}
        eyeRadius={eyeRadius}
        // eyeColor={"#444"}
      />
    </div>
  );
};

export default App;
