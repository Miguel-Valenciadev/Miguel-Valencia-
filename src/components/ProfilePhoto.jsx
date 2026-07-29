import miFoto from "../assets/profile.jpg";

export default function ProfilePhoto() {
  return (
    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/50 shadow-lg shadow-black/30 mx-auto mb-8 md:mx-0">
      <img
        src={miFoto}
        alt="Foto de Miguel Valencia"
        className="w-full h-full object-cover"
      />
    </div>
  );
}