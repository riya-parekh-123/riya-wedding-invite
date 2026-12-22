import { useEffect, useState } from "react";
import { Camera, Loader2, CheckCircle2 } from "lucide-react";

// Step 4 mein jo Google Apps Script Web App URL milega, usse yahan paste karein:
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwTmaQaJfVI3DcdzXGKAbD2DJeMxsmzq1Uk6Rj4O1kD1joDBuBW73PIqKjqqLpTzoxm/exec";

export default function PhotoAlbum() {
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const fetchPhotos = async () => {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes("YOUR_GOOGLE")) return;
    try {
      const res = await fetch(APPS_SCRIPT_URL);
      const data = await res.json();
      if (Array.isArray(data.photos)) setPhotos(data.photos);
    } catch (err) {
      console.error("Error loading photos:", err);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  // Image resize helper so uploads are fast and never fail size limits
  const compressImage = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 1600;
          const scale = Math.min(1, MAX_WIDTH / img.width);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          resolve(dataUrl.split(",")[1]);
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (APPS_SCRIPT_URL.includes("YOUR_GOOGLE")) {
      setStatusMsg("Please connect your Google Apps Script URL first.");
      return;
    }

    setUploading(true);
    setStatusMsg("");

    try {
      for (const file of files) {
        const base64 = await compressImage(file);
        const res = await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            fileName: `RiyaAvsar_${Date.now()}_${file.name}`,
            mimeType: "image/jpeg",
            data: base64,
          }),
        });
        const result = await res.json();
        if (result.url) {
          setPhotos((prev) => [{ id: result.id, url: result.url }, ...prev]);
        }
      }
      setStatusMsg("Photo added to Riya & Avsar's wedding album!");
    } catch (err) {
      console.error(err);
      setStatusMsg("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <section id="photos" className="mx-auto max-w-2xl px-5 py-16 text-center">
      <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-sage">
        For Riya &amp; Avsar
      </p>
      <h2 className="mt-2 font-serif text-3xl uppercase tracking-[0.15em] text-wine sm:text-4xl">
        Share Your Photos
      </h2>
      <p className="mx-auto mt-3 max-w-md font-serif text-lg italic text-espresso/80">
        Clicked a lovely moment of the couple? Add it to their wedding album
      </p>

      {/* Dashed Upload Box */}
      <label className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/70 bg-white/60 px-6 py-10 transition hover:border-wine hover:bg-white/90">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
        {uploading ? (
          <>
            <Loader2 className="h-9 w-9 animate-spin text-wine" />
            <p className="mt-3 font-sans text-xs uppercase tracking-[0.2em] text-wine">
              Uploading to album...
            </p>
          </>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-wine/10 text-wine">
              <Camera className="h-6 w-6" />
            </div>
            <p className="mt-3 font-serif text-xl text-espresso">
              Tap to add photos of the couple
            </p>
            <p className="mt-1 font-serif text-sm italic text-espresso/60">
              or drop them here
            </p>
          </>
        )}
      </label>

      {statusMsg && (
        <p className="mt-3 flex items-center justify-center gap-1.5 font-sans text-xs text-sage">
          <CheckCircle2 className="h-4 w-4" />
          {statusMsg}
        </p>
      )}

      {/* Horizontal / Grid Photo Gallery */}
      {photos.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="aspect-square overflow-hidden rounded-xl border border-gold/30 bg-white shadow-sm"
            >
              <img
                src={photo.url}
                alt="Wedding moment"
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}