const Signal = () => {
  const signal ="yellow"

  return (
    <>
      <div className="p-6 text-center mt-10">

        <p className="text-3xl font-bold  text-white bg-red-500 p-4 rounded-2xl shadow-md">
          {signal ==="red" &&
            "🛑 RED ALERT! If you cross now, even Traffic camera  will say 'Bro, why?!' Fine: ₹2000 😂"}
        </p>

       
        <p className="text-3xl font-bold  text-white bg-yellow-400 p-4 rounded-2xl shadow-md">
          {signal === "yellow" &&
            "⚠️ YELLOW ZONE! Slow down, my friend… This is not the time to prove Fast & Furious 😆"}
        </p>

        <p className="text-3xl font-bold text-white bg-green-500 p-4 rounded-2xl shadow-md">
          {signal === "green" &&
            "💚 GREEN GO GO GO! Fly like a rocket but with responsibility… "}
        </p>
      </div>
    </>
  );
};

export default Signal;
