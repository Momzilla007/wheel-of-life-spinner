
(() => {
  "use strict";

  // Wheel configuration
  const SEGMENT_COUNT = 51;
  const DEGREES_PER_SEGMENT = 360 / SEGMENT_COUNT;

  const MIN_EXTRA_TURNS = 5;
  const MAX_EXTRA_TURNS = 8;
  const SPIN_DURATION_MS = 6200;

  // Results elements
  const resultPanel = document.getElementById("resultPanel");
  const resultOutcome = document.getElementById("resultOutcome");
  const resultLifeStage = document.getElementById("resultLifeStage");
  const resultText = document.getElementById("resultText");

  // Results array
  const wheelResults = [

  // 0 — Final life outcome (purple segment)
  {
    outcome: "YOU LIVE",
    lifeStage: "Adult",
    text: "You live to 100 years old.\n\nAge: 100 years old\nLength: 3 m\nWeight: 150 kg"
  },

  // EGG STAGE

  // 1
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "The river conditions for spawning are not suitable. Your mother re-absorbs her eggs. You are not released.\n\nAge: 0 hours old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 2
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "There aren’t enough males at the spawning grounds. Your mother does not find a mate. You are not released.\n\nAge: 0 hours old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 3
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are not fertilized.\n\nAge: 1 hour old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 4
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are unable to stick to the gravel on the river bottom because it is covered in sand.\n\nAge: 2 hours old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 5
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are caught in a strong current and taken downstream.\n\nAge: 3 hours old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 6
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by a northern pike minnow.\n\nAge: 4 hours old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 7
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are exposed to a pathogen (disease).\n\nAge: 1 day old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 8
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "Water flow was slow during spawning and sand deposited in the spawning gravel. You are smothered and suffocate.\n\nAge: 1 day old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 9
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by a rainbow trout.\n\nAge: 1 day old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 10
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "There are no fences to keep cattle out of a creek that flows into the Nechako. Sand and silt flow downstream and smother you.\n\nAge: 2 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 11
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by dragonfly larvae.\n\nAge: 2 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 12
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "The rock you were stuck to was kicked over by a person walking through the river. You are squished.\n\nAge: 2 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 13
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by a rainbow trout.\n\nAge: 3 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 14
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "A jet boat stirs up the substrate and you detach from the gravel.\n\nAge: 3 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 15
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "The turbidity in the river is low. You are spotted by a predator and eaten.\n\nAge: 3 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 16
  {
    outcome: "YOU LIVE",
    lifeStage: "Egg",
    text: "The gravel you settle into remains clear of silt and sand and the river temperature is ideal for proper development.\n\nAge: 4 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 17
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by a juvenile sturgeon.\n\nAge: 4 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 18
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are crushed by gravel and cobble shifting during a high flow event.\n\nAge: 5 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 19
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "You are eaten by a merganser.\n\nAge: 5 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 20
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "A boat speeding through the spawning area stirs up the substrate and you are dislodged from your rock and get eaten.\n\nAge: 6 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 21
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "Due to poor water quality you get covered in saprolegnia fungus and it kills you.\n\nAge: 6 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 22
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "Pollution enters the river from a storm drain upstream of you. It kills you.\n\nAge: 7 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // 23
  {
    outcome: "YOU DIE",
    lifeStage: "Egg",
    text: "Turbidity is low and you are spotted by a juvenile chinook salmon and eaten.\n\nAge: 7 days old\nLength: 3 mm\nWeight: <0.01 g"
  },

  // LARVAE — YOLK-SAC STAGE

  // 24
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Yolk-Sac)",
    text: "Your yolk sac is not properly formed due to a genetic anomaly.\n\nAge: 7 days old\nLength: 4 mm\nWeight: <0.25 g"
  },

  // 25
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Yolk-Sac)",
    text: "Aquatic plants growing in the river deplete the oxygen in the water. You suffocate.\n\nAge: 10 days old\nLength: 5 mm\nWeight: <0.25 g"
  },

  // 26
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Yolk-Sac)",
    text: "You are eaten by a sculpin.\n\nAge: 12 days old\nLength: 6 mm\nWeight: <0.25 g"
  },

  // 27
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Yolk-Sac)",
    text: "The gravel you need to hide in is full of sand. You are washed downstream and eaten by a trout.\n\nAge: 17 days old\nLength: 8 mm\nWeight: <0.25 g"
  },

  // LARVAE — FREE-SWIMMING STAGE

  // 28
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You leave the gravel and are exposed for too long and get eaten by a great blue heron.\n\nAge: 19 days old\nLength: 1 cm\nWeight: <0.25 g"
  },

  // 29
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You are infected by a disease.\n\nAge: 20 days old\nLength: 1 cm\nWeight: <0.25 g"
  },

  // 30
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "‘Smoothing’ of the river banks from development makes the water flow too fast. You are swept downstream and eaten by a trout.\n\nAge: 22 days old\nLength: 1.25 cm\nWeight: <0.25 g"
  },

  // 31
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You get a disease.\n\nAge: 25 days old\nLength: 1.5 cm\nWeight: <0.25 g"
  },

  // 32
  {
    outcome: "YOU LIVE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You leave the spawning bed and drift downstream to an area with large substrate and in-stream hiding places.\n\nAge: 27 days old\nLength: 1.75 cm\nWeight: <0.25 g"
  },

  // 33
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "River temperature is too warm for proper development.\n\nAge: 29 days old\nLength: 2 cm\nWeight: <0.25 g"
  },

  // 34
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "Chemicals sprayed onto a field next to the river enter into the water after a rainstorm and poison you.\n\nAge: 30 days old\nLength: 2 cm\nWeight: <0.25 g"
  },

  // 35
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You begin to drift downstream and are eaten by a white fish.\n\nAge: 31 days old\nLength: 2.25 cm\nWeight: <0.25 g"
  },

  // 36
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "You leave the substrate and are washed downstream in the current and are eaten by a peamouth chub.\n\nAge: 32 days old\nLength: 2.25 cm\nWeight: <0.25 g"
  },

  // 37
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "The turbidity is lower than normal and you are easily spotted by a trout and get eaten.\n\nAge: 35 days old\nLength: 2.5 cm\nWeight: <0.25 g"
  },

  // 38
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "The river temperature spikes because there is too little water in the river. You die from high water temperature.\n\nAge: 38 days old\nLength: 2.75 cm\nWeight: <0.25 g"
  },

  // 39
  {
    outcome: "YOU DIE",
    lifeStage: "Larvae (Free Swimming)",
    text: "There is not enough food for you to survive in the area in which you settled. You starve.\n\nAge: 40 days old\nLength: 3 cm\nWeight: 0.25 g"
  },

  // JUVENILE STAGE

  // 40
  {
    outcome: "YOU LIVE",
    lifeStage: "Juvenile",
    text: "You elude predators by hiding under fallen logs in the river.\n\nAge: 6 months old\nLength: 10 cm\nWeight: 15 g"
  },

  // 41
  {
    outcome: "YOU DIE",
    lifeStage: "Juvenile",
    text: "You are caught and eaten by a river otter.\n\nAge: 1 years old\nLength: 30 cm\nWeight: 150 g"
  },

  // 42
  {
    outcome: "YOU DIE",
    lifeStage: "Juvenile",
    text: "You are injured by fishing line left in the river after someone was fishing.\n\nAge: 2 years old\nLength: 50 cm\nWeight: 400 g"
  },

  // 43
  {
    outcome: "YOU DIE",
    lifeStage: "Juvenile",
    text: "Rainbow trout entering the Nechako from small streams is limited due to human impacts in the stream. Your food supply is low. You starve.\n\nAge: 5 years old\nLength: 70 cm\nWeight: 2.5 kg"
  },

  // 44
  {
    outcome: "YOU DIE",
    lifeStage: "Juvenile",
    text: "You are caught in a gill-net. You die from your injuries.\n\nAge: 10 years old\nLength: 90 cm\nWeight: 4 kg"
  },

  // SUB-ADULT STAGE

  // 45
  {
    outcome: "YOU DIE",
    lifeStage: "Sub-Adult",
    text: "You are captured illegally by poachers.\n\nAge: 15 years old\nLength: 1 m\nWeight: 6 kg"
  },

  // 46
  {
    outcome: "YOU LIVE",
    lifeStage: "Sub-Adult",
    text: "You have enough food! Rainbow trout and young salmon come from healthy tributary streams.\n\nAge: 18 years old\nLength: 1.25 m\nWeight: 10 kg"
  },

  // 47
  {
    outcome: "YOU DIE",
    lifeStage: "Sub-Adult",
    text: "You are caught in a fishing net during the salmon run. You die from exhaustion and your injuries.\n\nAge: 20 years old\nLength: 1.5 m\nWeight: 15 kg"
  },

  // ADULT STAGE

  // 48
  {
    outcome: "YOU DIE",
    lifeStage: "Adult",
    text: "You are caught in a gill-net and die from your injuries.\n\nAge: 25 years old\nLength: 1.75 m\nWeight: 25 kg"
  },

  // 49
  {
    outcome: "YOU LIVE",
    lifeStage: "Adult",
    text: "You have survived to spawning age!\n\nAge: 40 years old\nLength: 2 m\nWeight: 40 kg"
  },

  // 50
  {
    outcome: "YOU DIE",
    lifeStage: "Adult",
    text: "A propeller from a boat cuts into your back while you warm yourself in a lake. You die from your injury.\n\nAge: 70 years old\nLength: 2.75 m\nWeight: 85 kg"
  }

];


  // Wheel elements
  const wheelImage = document.getElementById("wheelImage");
  const spinButton = document.getElementById("spinButton");
  const resetButton = document.getElementById("resetButton");
  const status = document.getElementById("status");

  let currentRotation = 0;
  let isSpinning = false;
  let fallbackTimer = null;

// Generate a random segment
  function randomInt(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const range = 4294967296;
      const limit = range - (range % max);
      const values = new Uint32Array(1);

      do {
        window.crypto.getRandomValues(values);
      } while (values[0] >= limit);

      return values[0] % max;
    }

    return Math.floor(Math.random() * max);
  }

  function showSelectedResult(segmentIndex) {

    const result = wheelResults[segmentIndex];

    if (!result) {
      status.textContent = "Unable to find the selected wheel result.";
      console.error("Missing wheel result:", segmentIndex);
      return;
    }

  resultOutcome.textContent = result.outcome;
    resultLifeStage.textContent = result.lifeStage;
    resultText.textContent = result.text;

    resultPanel.hidden = false;

    resultPanel.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }

// Finish spinning
  function finishSpin(nextRotation, selectedSegment) {

    if (!isSpinning) return;

    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }

    currentRotation = nextRotation;
    isSpinning = false;

    spinButton.disabled = false;

    spinButton.querySelector(".button-label").textContent =
      "Spin again";

    resetButton.hidden = false;

    // Display the actual selected segment
    showSelectedResult(selectedSegment);

    status.textContent =
      "Your wheel has stopped! Your result is displayed below.";
  }

// Spin the wheel
  function spin() {

    if (isSpinning) return;

    isSpinning = true;

    spinButton.disabled = true;
    resetButton.hidden = true;

    // Hide the previous result
    resultPanel.hidden = true;

    spinButton.querySelector(".button-label").textContent =
      "Spinning...";

    status.textContent = "The wheel is spinning!";

    // Randomly select one of the 51 segments
    const selectedSegment = randomInt(SEGMENT_COUNT);

    const segmentCentre =
      selectedSegment * DEGREES_PER_SEGMENT;

    const currentModulo =
      ((currentRotation % 360) + 360) % 360;

    const currentSegmentCentre =
      (segmentCentre + currentModulo) % 360;

    const correction =
      (360 - currentSegmentCentre) % 360;

    const extraTurns =
      MIN_EXTRA_TURNS +
      randomInt(MAX_EXTRA_TURNS - MIN_EXTRA_TURNS + 1);

    const nextRotation =
      currentRotation +
      extraTurns * 360 +
      correction;

    // Animate wheel
    function onTransitionEnd(event) {

      if (event.propertyName !== "transform") return;

      wheelImage.removeEventListener(
        "transitionend",
        onTransitionEnd
      );

      finishSpin(nextRotation, selectedSegment);
    }

    wheelImage.addEventListener(
      "transitionend",
      onTransitionEnd
    );

    wheelImage.style.transition =
      `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.72, 0.08, 1)`;

    void wheelImage.offsetWidth;

    wheelImage.style.transform =
      `rotate(${nextRotation}deg)`;

    // Fallback in case transitionend doesn't fire
    fallbackTimer = setTimeout(() => {

      wheelImage.removeEventListener(
        "transitionend",
        onTransitionEnd
      );

      finishSpin(nextRotation, selectedSegment);

    }, SPIN_DURATION_MS + 500);
  }

// Reset wheel
  function resetWheel() {

    if (isSpinning) return;

    currentRotation = 0;

    wheelImage.style.transition = "transform 500ms ease";

    wheelImage.style.transform = "rotate(0deg)";

    spinButton.querySelector(".button-label").textContent =
      "Spin the wheel";

    resetButton.hidden = true;
    resultPanel.hidden = true;

    status.textContent =
      "Ready? Select Spin the wheel to begin.";
  }

// Button events
  spinButton.addEventListener("click", spin);

  resetButton.addEventListener("click", resetWheel);

})();
