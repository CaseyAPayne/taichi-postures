// 1. THE DATA: Separated into Name and Posture ID
const form37 = [
    { name: "Preparation", posture: "1", desc: "Feet shoulder width, sink chi, arms relaxed." },
    { name: "Beginning", posture: "2", desc: "Arms float up to shoulder height and gently press down." },
    { name: "Ward Off, Left", posture: "3", desc: "Turn right, shift weight, step left, left arm arcs up to chest height." },
    { name: "Ward Off, Right", posture: "4", desc: "Step right, right arm expands forward, left hand rests near right elbow." },
    { name: "Roll Back", posture: "5", desc: "Turn waist right, both hands sweep down and back to the right hip." },
    { name: "Press", posture: "6", desc: "Left palm touches right wrist, shift weight forward, press straight out." },
    { name: "Push", posture: "7", desc: "Separate hands, sit back over left leg, then surge forward pushing with both palms." },
    { name: "Single Whip", posture: "8", desc: "Right hand forms a hook, turn left 180 degrees, left palm strikes out." },
    { name: "Lift Hands", posture: "9", desc: "Step right heel forward, hands close together as if holding a large ball." },
    { name: "Shoulder Strike", posture: "10", desc: "Step right foot, fold right arm, lean forward slightly to strike with shoulder." },
    { name: "White Crane Spreads Wings", posture: "11", desc: "Weight on back leg, right arm sweeps up, left arm sweeps down to block." },
    { name: "Brush Knee, Left", posture: "12", desc: "Left hand brushes over left knee, right hand pushes forward." },
    { name: "Play The Lute (Pipa)", posture: "13", desc: "Half step up, weight on back leg, hands strum an invisible guitar." },
    { name: "Brush Knee, Left", posture: "**", desc: "Repeat: Left hand brushes knee, right hand pushes forward." },
    { name: "Step Forward, Deflect Downward, Parry, and Punch", posture: "14", desc: "Fist at hip, step left, block right, punch straight forward." },
    { name: "Withdraw and Push (Apparent Close-Up)", posture: "15", desc: "Slide left hand under right arm, sit back to withdraw, then push forward." },
    { name: "Cross Hands", posture: "16", desc: "Turn to the front, shift weight, and cross both arms in front of the chest." },
    { name: "Embrace Tiger, Return to Mountain", posture: "17", desc: "Step diagonally back to the right, sweep hands, and roll back." },
    { name: "Roll Back (diagonal)", posture: "**", desc: "Diagonal variation: hands sweep down and back to the hip." },
    { name: "Press (diagonal)", posture: "**", desc: "Left palm to right wrist, press out on the diagonal." },
    { name: "Push (diagonal)", posture: "**", desc: "Separate hands, sit back, push forward on the diagonal." },
    { name: "Diagonal Single Whip", posture: "**", desc: "Right hook hand, step and strike with left palm to the corner." },
    { name: "Fist Under Elbow", posture: "18", desc: "Weight on right leg, left heel touches down, right fist rests under left elbow." },
    { name: "Repulse Monkey, Right", posture: "19", desc: "Step back with right foot, right hand pushes out, left hand pulls back." },
    { name: "Repulse Monkey, Left", posture: "20", desc: "Step back with left foot, left hand pushes out, right hand pulls back." },
    { name: "Repulse Monkey, Right", posture: "**", desc: "Repeat: Step back, right hand pushes, left pulls back." },
    { name: "Repulse Monkey, Left", posture: "**", desc: "Repeat: Step back, left hand pushes, right pulls back." },
    { name: "Diagonal Flying", posture: "21", desc: "Step right, uncross arms in a massive diagonal sweep, splitting energy." },
    { name: "Wave Hands Like Clouds, Left", posture: "22", desc: "Shift weight side to side, stepping left, as hands trace large continuous circles." },
    { name: "Wave Hands Like Clouds, Right", posture: "23", desc: "Continue the cloud-like circular sweeps while shifting weight." },
    { name: "Wave Hands Like Clouds, Left", posture: "**", desc: "Repeat: Shift weight and step left, tracing circles." },
    { name: "Wave Hands Like Clouds, Right", posture: "**", desc: "Repeat: Continue the sweeping cloud hands." },
    { name: "Wave Hands Like Clouds, Left", posture: "**", desc: "Repeat: Final step in the cloud hands sequence." },
    { name: "Single Whip", posture: "**", desc: "Transition into hook hand and left palm strike." },
    { name: "Snake Creeps Down", posture: "24", desc: "Squat deep on the right leg, left leg extends flat, left hand slides down the leg." },
    { name: "Golden Rooster Stands on One Leg, Right", posture: "25", desc: "Rise up, stand on right leg, left knee and left hand lift toward the sky." },
    { name: "Golden Rooster Stands on One Leg, Left", posture: "26", desc: "Step down, stand on left leg, right knee and right hand lift toward the sky." },
    { name: "Separate Right Foot", posture: "27", desc: "Cross hands, then open them wide while kicking the right foot out diagonally." },
    { name: "Separate Left Foot", posture: "28", desc: "Cross hands, then open them wide while kicking the left foot out diagonally." },
    { name: "Turn Body and Kick With Heel", posture: "29", desc: "Spin 180 degrees on the right heel, cross hands, and execute a left heel kick." },
    { name: "Brush Knee, Left", posture: "**", desc: "Repeat: Left hand brushes knee, right hand pushes forward." },
    { name: "Brush Knee, Right", posture: "30", desc: "Step forward with the right foot, brush right knee, left hand pushes forward." },
    { name: "Step Forward and Punch low", posture: "31", desc: "Step forward with the right foot and drive a right fist down toward the ground." },
    { name: "Ward Off, Right", posture: "**", desc: "Repeat: Right arm expands forward to ward off." },
    { name: "Roll Back", posture: "**", desc: "Repeat: Both hands sweep down and back." },
    { name: "Press", posture: "**", desc: "Repeat: Press straight out with both hands." },
    { name: "Push", posture: "**", desc: "Repeat: Surge forward pushing with both palms." },
    { name: "Single Whip", posture: "**", desc: "Repeat: Hook hand, turn and strike with left palm." },
    { name: "Fair Lady Weaves (Works) Shuttle I", posture: "32", desc: "Step to the corner, left hand blocks high to protect the head, right hand pushes." },
    { name: "Fair Lady Weaves (Works) Shuttle II", posture: "33", desc: "Step to the next corner, right hand blocks high, left hand pushes." },
    { name: "Fair Lady Weaves (Works) Shuttle I", posture: "**", desc: "Repeat: Move to the third corner, left blocks high, right pushes." },
    { name: "Fair Lady Weaves (Works) Shuttle II", posture: "**", desc: "Repeat: Move to the fourth corner, right blocks high, left pushes." },
    { name: "Ward Off, Left", posture: "**", desc: "Repeat: Step left, left arm arcs up." },
    { name: "Ward Off, Right", posture: "**", desc: "Repeat: Step right, right arm expands." },
    { name: "Roll Back", posture: "**", desc: "Repeat: Hands sweep down and back." },
    { name: "Press", posture: "**", desc: "Repeat: Shift forward and press." },
    { name: "Push", posture: "**", desc: "Repeat: Sit back and surge forward to push." },
    { name: "Single Whip", posture: "**", desc: "Repeat: Hook hand, turn and strike with left palm." },
    { name: "Snake Creeps Down", posture: "**", desc: "Repeat: Squat deep, slide hand down the extended leg." },
    { name: "Step Up to Seven Stars", posture: "34", desc: "Step forward, cross fists at the wrists in front of your face." },
    { name: "Retreat to Ride Tiger", posture: "35", desc: "Step back, separate hands, right hand high and left hand low." },
    { name: "Turn Body Sweep Lotus Leg", posture: "36", desc: "Spin around, sweep the right leg in a high crescent kick, slapping it with both hands." },
    { name: "Bend Bow Shoot Tiger", posture: "37", desc: "Drop into a stance, fists chambered, and punch diagonally like drawing a massive bow." },
    { name: "Step up, Deflect Downward, Parry, and Punch", posture: "**", desc: "Repeat: Step, block, and punch straight forward." },
    { name: "Withdraw and push (Apparent Close-Up)", posture: "**", desc: "Repeat: Slide hand under, sit back, and push." },
    { name: "Cross Hands", posture: "**", desc: "Turn to the front, cross both arms to close the form." }
];

let currentIndex = 0;
const timeline = document.getElementById('timeline-container');
const nextBtn = document.getElementById('next-btn');
const resetBtn = document.getElementById('reset-btn');

function revealNextMove() {
    if (currentIndex >= form37.length) return;

    const allCards = document.querySelectorAll('.move-card');
    allCards.forEach(card => card.classList.remove('current-move'));

    const moveData = form37[currentIndex];
    const newCard = document.createElement('div');
    newCard.className = 'move-card current-move'; 
    
    // THE MAGIC: Notice how we build the sequence number, the name, and the badge!
    newCard.innerHTML = `
        <h2>${currentIndex + 1}. ${moveData.name} <span class="posture-badge">${moveData.posture}</span></h2>
        <p>${moveData.desc}</p>
    `;

    timeline.appendChild(newCard);
    newCard.scrollIntoView({ behavior: "smooth", block: "center" });

    currentIndex++;

    if (currentIndex >= form37.length) {
        nextBtn.classList.add('hidden');
        resetBtn.classList.remove('hidden');
    }
}

function resetTimeline() {
    timeline.innerHTML = '';
    currentIndex = 0;
    resetBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    revealNextMove();
}

revealNextMove();
