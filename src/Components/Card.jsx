

const Card = () => {



  const name="vikey";
  const city="coimbatore";
  const age=22
  const job_roll="ux designer"

  const twist=true
  return (
   <>
   <div className="text-center">
  <h1 className="text-2xl">
    The Midnight Pixel
  </h1>

  <h2>

Character Profile
Name: {name}

City: {city}

Age: {age}

Job Role:{job_roll}

 {name} stared at his dual monitors until the lines of code began to blur. 
It was 2:00 AM in Austin, and the hum of the city outside his apartment window had finally quieted down.
Being a {age}freelancer had its perks, but tight deadlines weren't one of them.</h2><br />

<h3>As a {job_roll}, Leo was obsessed with flow and intuition, but the app interface he was building felt clunky.
   He stood up, stretched his back, and walked to the balcony for some fresh air. He watched the traffic
   lights change rhythmically on the street below—Red. Green. Yellow. Red.</h3><br />


   <h4>He rushed back inside. He didn't need to change the colors; he needed to change the timing of the animations. 
    He adjusted the transition speed by 0.3 seconds. It was a tiny change, but when he tested it,
     the menu slid open like butter.</h4>

   </div>
  {twist? <div className="text-center mt-10 bg-fuchsia-300">
    <h2 className="text-2xl">Twist in the story</h2>
    <p>The traffic light didn't snap to green; it faded smoothly, taking exactly 3 seconds—the same transition time Leo had just applied to his app.<br/>

Frozen, he looked back at his screen. He quickly typed a command to make the app's background color black.<br/>

Instantly, all the lights in Austin vanished. The entire city went dark. Leo realized his job was not designing an app, but designing the world he lived in.</p>
   </div>:""}
   
   
   
   </>
  )
}

export default Card