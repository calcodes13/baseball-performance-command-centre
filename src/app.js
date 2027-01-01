// ============================================
// BASEBALL PERFORMANCE COMMAND CENTRE
// Sprint 1.2A Foundation
// ============================================

// ============================================
// MICROSOFT AUTHENTICATION
// ============================================



// ============================================
// APPLICATION DATA MODEL
// ============================================

const model = {

    version: "1.0",

    lastModified: null,

    profile: {},

    checkin: {},

    workouts: {
        monday: {},
        tuesday: {},
        thursday: {},
        saturday: {}
    }

};

function buildBPCCDocument() {

    const documentData = {

        version: "1.0",

        lastModified:
            new Date().toISOString(),

        profile: {

            weight:
                document.getElementById(
                    "weight"
                )?.value || ""

        },

        checkin: {

            sleep:
                document.getElementById(
                    "sleep"
                )?.value || "",

            energy:
                document.getElementById(
                    "energy"
                )?.value || "",

            shoulder:
                document.getElementById(
                    "shoulder"
                )?.value || "",

            forearm:
                document.getElementById(
                    "forearm"
                )?.value || "",

            notes:
                document.getElementById(
                    "notes"
                )?.value || ""

        },

        workouts: {}

    };

    document
        .querySelectorAll("[data-k]")
        .forEach(element => {

            documentData.workouts[
                element.dataset.k
            ] =
                element.type === "checkbox"
                    ? element.checked
                    : element.value;

        });

    return documentData;

}


// ============================================
// EXERCISE LIBRARY
// ============================================

const ex = {

    monday: [

        {
            id: "broad_jumps",
            name: "Broad Jumps",
            instructions: "Explode forward as far as possible and stick the landing.",
            sets: 5,
            type: "reps"
        },

        {
            id: "skater_bounds",
            name: "Skater Bounds",
            instructions: "Jump laterally and land under control on the opposite leg.",
            sets: 3,
            type: "reps"
        },

        {
            id: "bulgarian_split_squat",
            name: "Bulgarian Split Squat",
            instructions: "Rear foot elevated. Lower under control and drive upward strongly.",
            sets: 4,
            type: "reps"
        },

        {
            id: "reverse_lunge",
            name: "Reverse Lunge",
            instructions: "Step backward and lower under control before driving back to standing.",
            sets: 3,
            type: "reps"
        },

        {
            id: "single_leg_rdl",
            name: "Single-Leg RDL",
            instructions: "Hinge at the hip while maintaining balance and a neutral spine.",
            sets: 3,
            type: "reps"
        },

        {
            id: "step_ups",
            name: "Step-Ups",
            instructions: "Drive through the lead foot until fully upright.",
            sets: 3,
            type: "reps"
        },

        {
            id: "side_plank",
            name: "Side Plank",
            instructions: "Hold a straight body position while bracing the core.",
            sets: 3,
            type: "time"
        },

        {
            id: "dead_bug",
            name: "Dead Bug",
            instructions: "Maintain core tension while extending opposite arm and leg.",
            sets: 3,
            type: "reps"
        },

        {
            id: "pallof_press",
            name: "Pallof Press",
            instructions: "Press away from the chest while resisting torso rotation.",
            sets: 3,
            type: "reps"
        }

    ],

    tuesday: [

        {
            id: "pullups",
            name: "Pull-Ups",
            instructions: "Pull chest toward the bar using a full range of motion.",
            sets: 5,
            type: "reps"
        },

        {
            id: "chinups",
            name: "Chin-Ups",
            instructions: "Underhand grip. Pull until chin clears the bar.",
            sets: 3,
            type: "reps"
        },

        {
            id: "band_rows",
            name: "Band Rows",
            instructions: "Pull elbows back while squeezing the shoulder blades together.",
            sets: 4,
            type: "reps"
        },

        {
            id: "pushups",
            name: "Push-Ups",
            instructions: "Maintain a straight body position while lowering under control.",
            sets: 4,
            type: "reps"
        },

        {
            id: "pike_pushups",
            name: "Pike Push-Ups",
            instructions: "Push vertically through the shoulders from a pike position.",
            sets: 3,
            type: "reps"
        },

        {
            id: "face_pulls",
            name: "Face Pulls",
            instructions: "Pull toward eye level while externally rotating the shoulders.",
            sets: 3,
            type: "reps"
        },

        {
            id: "external_rotations",
            name: "External Rotations",
            instructions: "Rotate the forearm outward while maintaining elbow position.",
            sets: 3,
            type: "reps"
        },

        {
            id: "pull_aparts",
            name: "Band Pull-Aparts",
            instructions: "Pull band apart while keeping arms straight.",
            sets: 3,
            type: "reps"
        },

        {
            id: "ytw",
            name: "Y-T-W Raises",
            instructions: "Move through Y, T and W positions with controlled motion.",
            sets: 3,
            type: "reps"
        },

        {
            id: "wrist_extension",
            name: "Wrist Extensions",
            instructions: "Extend the wrist through a controlled range of motion.",
            sets: 2,
            type: "reps"
        },

        {
            id: "wrist_flexion",
            name: "Wrist Flexion",
            instructions: "Flex the wrist slowly through a full range.",
            sets: 2,
            type: "reps"
        },

        {
            id: "pronation",
            name: "Pronation",
            instructions: "Rotate the forearm inward while maintaining control.",
            sets: 2,
            type: "reps"
        },

        {
            id: "supination",
            name: "Supination",
            instructions: "Rotate the forearm outward while maintaining control.",
            sets: 2,
            type: "reps"
        }

    ],

    thursday: [

        {
            id: "conditioning",
            name: "Conditioning Session",
            instructions: "Record the primary conditioning activity completed.",
            sets: 1,
            type: "activity"
        },

        {
            id: "mobility",
            name: "Mobility Work",
            instructions: "Complete the prescribed mobility sequence.",
            sets: 1,
            type: "activity"
        },

        {
            id: "shoulder_rehab",
            name: "Shoulder Rehab",
            instructions: "Complete all prescribed shoulder maintenance work.",
            sets: 1,
            type: "activity"
        }

    ],

    saturday: [

        {
            id: "sprint10",
            name: "10m Sprints",
            instructions: "Accelerate maximally from a standing start.",
            sets: 4,
            type: "time"
        },

        {
            id: "sprint20",
            name: "20m Sprints",
            instructions: "Accelerate aggressively while maintaining posture.",
            sets: 4,
            type: "time"
        },

        {
            id: "sprint30",
            name: "30m Sprints",
            instructions: "Maintain acceleration through the full distance.",
            sets: 4,
            type: "time"
        },

        {
            id: "lateral_shuffle",
            name: "Lateral Shuffle",
            instructions: "Move laterally while maintaining a low athletic position.",
            sets: 3,
            type: "reps"
        },

        {
            id: "shuttle_5105",
            name: "5-10-5 Shuttle",
            instructions: "Change direction explosively while maintaining balance.",
            sets: 5,
            type: "time"
        },

        {
            id: "drop_step",
            name: "Drop Step Drill",
            instructions: "Open the hips and move explosively from the defensive position.",
            sets: 3,
            type: "reps"
        },

        {
            id: "crossover",
            name: "Crossover Drill",
            instructions: "Cross over efficiently while maintaining body control.",
            sets: 3,
            type: "reps"
        },

        {
            id: "rotation_punch",
            name: "Rotational Punches",
            instructions: "Generate force through hip and torso rotation.",
            sets: 3,
            type: "reps"
        },

        {
            id: "woodchops",
            name: "Woodchops",
            instructions: "Drive rotational movement through the core.",
            sets: 3,
            type: "reps"
        },

        {
            id: "anti_rotation",
            name: "Anti-Rotation Holds",
            instructions: "Resist rotation while maintaining posture.",
            sets: 3,
            type: "time"
        },

        {
            id: "baseball_movement",
            name: "Baseball Movement Practice",
            instructions: "Complete prescribed defensive movement drills.",
            sets: 1,
            type: "activity"
        }

    ]

};

// ============================================
// SPRINT 11.2D
// WORKOUT DURATION ESTIMATION ENGINE
// ============================================

// Provisional estimation assumptions.
// These values estimate duration only.
// They do not prescribe training tempo or rest.

const durationProfiles = {
    strength: {
        secondsPerRep: 4,
        restSeconds: 120
    },

    controlled: {
        secondsPerRep: 5,
        restSeconds: 120
    },

    accessory: {
        secondsPerRep: 4,
        restSeconds: 90
    },

    explosive: {
        secondsPerRep: 2,
        restSeconds: 180
    },

    core: {
        secondsPerRep: 4,
        restSeconds: 60
    }
};

// Explicit exercise classifications.

const exerciseDurationMetadata = {
    broad_jumps: { category: "explosive" },
    skater_bounds: {
        category: "explosive",
        unilateral: true
    },

    bulgarian_split_squat: {
        category: "strength",
        unilateral: true
    },

    reverse_lunge: {
        category: "strength",
        unilateral: true
    },

    single_leg_rdl: {
        category: "controlled",
        unilateral: true
    },

    step_ups: {
        category: "strength",
        unilateral: true
    },

    dead_bug: { category: "core" },
    pallof_press: { category: "core" },

    pullups: { category: "strength" },
    chinups: { category: "strength" },
    band_rows: { category: "accessory" },
    pushups: { category: "strength" },
    pike_pushups: { category: "strength" },

    face_pulls: { category: "accessory" },
    external_rotations: { category: "accessory" },
    pull_aparts: { category: "accessory" },
    ytw: { category: "accessory" },

    wrist_extension: { category: "accessory" },
    wrist_flexion: { category: "accessory" },
    pronation: { category: "accessory" },
    supination: { category: "accessory" },

    lateral_shuffle: { category: "explosive" },
    drop_step: { category: "explosive" },
    crossover: { category: "explosive" },
    rotation_punch: { category: "explosive" },
    woodchops: { category: "core" },

    // Timed exercises:
    // workSeconds represents estimated work per set.

    side_plank: {
        workSeconds: 60,
        restSeconds: 60
    },

    sprint10: {
        workSeconds: 10,
        restSeconds: 180
    },

    sprint20: {
        workSeconds: 15,
        restSeconds: 180
    },

    sprint30: {
        workSeconds: 20,
        restSeconds: 180
    },

    shuttle_5105: {
        workSeconds: 20,
        restSeconds: 180
    },

    anti_rotation: {
        workSeconds: 60,
        restSeconds: 60
    },

    // Activity estimates:
    // Fixed provisional durations in seconds.

    conditioning: {
        fixedSeconds: 900
    },

    mobility: {
        fixedSeconds: 600
    },

    shoulder_rehab: {
        fixedSeconds: 600
    },

    baseball_movement: {
        fixedSeconds: 900
    }
};

// ============================================
// ESTIMATE ONE EXERCISE
// ============================================

function estimateExerciseSeconds(exercise) {

    const metadata =
        exerciseDurationMetadata[exercise.id];

    if (!metadata) {
        return null;
    }

    const sets = Math.max(
        1,
        Number(exercise.sets) || 1
    );

    if (metadata.fixedSeconds !== undefined) {
        return metadata.fixedSeconds;
    }

    if (metadata.workSeconds !== undefined) {

        const workTime =
            sets * metadata.workSeconds;

        const restTime =
            Math.max(0, sets - 1) *
            metadata.restSeconds;

        return workTime + restTime;
    }

    const profile =
        durationProfiles[metadata.category];

    if (!profile) {
        return null;
    }

    const repsPerSet = 8;

    const totalReps =
        repsPerSet *
        (metadata.unilateral ? 2 : 1);

    const workTime =
        sets *
        totalReps *
        profile.secondsPerRep;

    const restTime =
        Math.max(0, sets - 1) *
        profile.restSeconds;

    return workTime + restTime;
}

// ============================================
// ESTIMATE COMPLETE WORKOUT
// ============================================

function estimateWorkoutSeconds(exercises) {

    if (!exercises || exercises.length === 0) {
        return null;
    }

    let totalSeconds = 0;

    for (const exercise of exercises) {

        const estimate =
            estimateExerciseSeconds(exercise);

        if (estimate === null) {
            return null;
        }

        totalSeconds += estimate;
    }

    // One minute between consecutive exercises.
    // No transition is added after the final exercise.

    const transitionSeconds =
        Math.max(0, exercises.length - 1) * 60;

    return totalSeconds + transitionSeconds;
}

// ============================================
// FORMAT APPROXIMATE DURATION
// ============================================

function formatEstimatedDuration(seconds) {

    if (
        !Number.isFinite(seconds) ||
        seconds < 0
    ) {
        return "Estimate unavailable";
    }

    const totalMinutes =
        Math.max(1, Math.ceil(seconds / 60));

    if (totalMinutes < 60) {
        return `~${totalMinutes} min`;
    }

    const roundedMinutes =
        Math.round(totalMinutes / 5) * 5;

    const hours =
        Math.floor(roundedMinutes / 60);

    const minutes =
        roundedMinutes % 60;

    if (minutes === 0) {
        return `~${hours} hr`;
    }

    return `~${hours} hr ${minutes} min`;
}

// ============================================
// SPRINT 12.2B
// TAB NAVIGATION AND ACTIVE-STATE SYNCHRONISATION
// ============================================

function showTab(id) {

    const targetTab =
        document.getElementById(id);

    if (!targetTab) {
        console.warn(
            "Navigation target not found:",
            id
        );
        return;
    }

    // ========================================
    // EXISTING CONTENT NAVIGATION
    // ========================================

    document
        .querySelectorAll(".tab")
        .forEach(tab => {
            tab.classList.remove("active");
        });

    targetTab.classList.add("active");

    // ========================================
    // BOTTOM NAVIGATION ACTIVE STATE
    // ========================================

    document
        .querySelectorAll(".mobile-nav-item")
        .forEach(button => {

            const isActive =
                button.dataset.tab === id;

            button.classList.toggle(
                "is-active",
                isActive
            );

            if (isActive) {
                button.setAttribute(
                    "aria-current",
                    "page"
                );
            } else {
                button.removeAttribute(
                    "aria-current"
                );
            }
        });

    // Recalculate Check-In instrumentation only
    // after the tab becomes visible and measurable.
    if (id === "checkin") {
        update();
    }

    // Return to the top when changing tabs.
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
}

// ============================================
// SPRINT 20.2A
// PRACTICE FOUNDATION INTERACTION
// ============================================

function initialisePracticeFoundation() {
    const home =
        document.getElementById("practiceHome");

    const builder =
        document.getElementById("practiceBuilder");

    const startButton =
        document.getElementById("practiceStartButton");

    const backButton =
        document.getElementById("practiceBackButton");

    const continueButton =
        document.getElementById("practiceContinueButton");

    const heading =
        document.getElementById("practiceStepHeading");

    const description =
        document.getElementById("practiceStepDescription");

    const options =
        document.getElementById("practiceSelectionOptions");

    const errorOutput =
        document.getElementById("practiceSelectionError");

    const progress =
        document.querySelector(".practice-progress");

    const progressFill =
        document.getElementById("practiceProgressFill");

    if (
        !home ||
        !builder ||
        !startButton ||
        !backButton ||
        !continueButton ||
        !heading ||
        !description ||
        !options ||
        !errorOutput ||
        !progress ||
        !progressFill
    ) {
        return;
    }

    const focusOptions = [
        "Hitting",
        "Fielding",
        "Throwing",
        "Base running",
        "Footwork"
    ];

    const spaceOptions = [
        "Infield",
        "Outfield",
        "Bullpen",
        "Batting cage",
        "Indoor turf",
        "Gym",
        "Backyard",
        "Open field",
        "Indoor open space"
    ];

    const resourceMap = {
        "Hitting": [
            "Bat",
            "Baseballs",
            "Tee",
            "Net",
            "Pitching machine",
            "Partner"
        ],
        "Fielding": [
            "Glove",
            "Baseballs",
            "Partner",
            "Rebounder",
            "Cones"
        ],
        "Throwing": [
            "Glove",
            "Baseballs",
            "Partner",
            "Target",
            "Net"
        ],
        "Base running": [
            "Bases",
            "Cones",
            "Stopwatch",
            "Partner"
        ],
        "Footwork": [
            "Cones",
            "Ladder",
            "Hurdles"
        ]
    };

    const selections = {
        focus: new Set(),
        space: new Set(),
        resources: new Set()
    };

    const stages = [
        "focus",
        "space",
        "resources"
    ];

    let currentStage = "home";

    // ============================================
    // SPRINT 20.5B-2
    // UNIFIED PRACTICE HOME
    // ============================================

    const practiceHomeCard =
        home.querySelector(".practice-home-card");

    const practiceHomeDescription =
        practiceHomeCard?.querySelector("p");

    const progressOriginalParent = progress.parentElement;
    const progressOriginalNextSibling = progress.nextSibling;

    if (practiceHomeCard) {
        startButton.classList.add("practice-e2-primary");

        practiceHomeCard.append(
            startButton,
            progress
        );

        practiceHomeCard.classList.add(
            "practice-home-primary-card"
        );
    }

    function updateProgress(percentage) {
        if (currentStage === "home" && practiceHomeCard) {
            practiceHomeCard.appendChild(progress);
        } else if (progressOriginalParent) {
            progressOriginalParent.insertBefore(
                progress,
                progressOriginalNextSibling
            );
        }

        progressFill.style.width =
            `${percentage}%`;

        progress.setAttribute(
            "aria-valuenow",
            String(percentage)
        );
    }

    function getResourceOptions() {
        return [
            ...new Set(
                [...selections.focus].flatMap(
                    focus => resourceMap[focus] || []
                )
            )
        ];
    }

    function getStageOptions(stage) {
        if (stage === "focus") {
            return focusOptions;
        }

        if (stage === "space") {
            return spaceOptions;
        }

        return getResourceOptions();
    }

    function showError(message) {
        errorOutput.textContent = message;
        errorOutput.hidden = !message;
    }

    function renderTiles(stage) {
        options.replaceChildren();

        const selected = selections[stage];

        getStageOptions(stage).forEach(label => {
            const tile =
                document.createElement("button");

            tile.type = "button";
            tile.className = "practice-selection-tile";

            tile.textContent = label;

            tile.setAttribute(
                "aria-pressed",
                String(selected.has(label))
            );

            tile.addEventListener("click", () => {
                if (selected.has(label)) {
                    selected.delete(label);
                } else {
                    selected.add(label);
                }

                tile.setAttribute(
                    "aria-pressed",
                    String(selected.has(label))
                );

                updateContinueButton();
                showError("");
            });

            options.appendChild(tile);
        });
    }

    // ============================================
    // SPRINT 20.5B
    // SIMPLIFIED PROGRESSION FEEDBACK
    // ============================================

    const practiceSelectionCount =
        document.createElement("div");

    practiceSelectionCount.className =
        "practice-selection-count";

    practiceSelectionCount.setAttribute(
        "aria-live",
        "polite"
    );

    continueButton.closest(
        ".practice-action-row"
    )?.insertAdjacentElement(
        "beforebegin",
        practiceSelectionCount
    );

    function updateContinueButton() {
        const count = selections[currentStage].size;

        continueButton.textContent = "CONTINUE ›";

        let countOutput = document.getElementById(
            "practiceSelectionCount"
        );

        if (!countOutput) {
            countOutput = document.createElement("div");
            countOutput.id = "practiceSelectionCount";
            countOutput.className = "practice-selection-count";
            countOutput.setAttribute("aria-live", "polite");

            const actionRow = continueButton.closest(
                ".practice-action-row"
            );

            if (actionRow) {
                actionRow.insertAdjacentElement(
                    "beforebegin",
                    countOutput
                );
            }
        }

        countOutput.textContent =
            `${count} SELECTED`;
    }

    function showStage(stage) {
        currentStage = stage;

        home.hidden = stage !== "home";
        builder.hidden = stage === "home";

        showError("");

        if (stage === "home") {
            updateProgress(0);
            return;
        }

        const stageDetails = {
            focus: {
                heading: "What will you practise?",
                description: "Select all that apply.",
                progress: 15
            },
            space: {
                heading: "Where can you practise?",
                description: "Select all available spaces.",
                progress: 30
            },
            resources: {
                heading: "What do you have?",
                description: "Select available resources.",
                progress: 45
            }
        };

        const details = stageDetails[stage];

        heading.textContent = details.heading;
        description.textContent = details.description;

        updateProgress(details.progress);

        renderTiles(stage);
        updateContinueButton();
    }

    // ============================================
    // SPRINT 20.3D
    // FRESH PRACTICE STATE
    // ============================================

    startButton.addEventListener("click", () => {
        // Clear selections from previous sessions.
        selections.focus.clear();
        selections.space.clear();
        selections.resources.clear();

        selectedActivities.clear();

        // Restore the approved default duration.
        durationSlider.value = "60";

        durationValue.textContent =
            formatPracticeDuration(60);

        // Clear any previous review messages.
        reviewError.textContent = "";
        reviewError.hidden = true;

        // Reset the builder to its first stage.
        showStage("focus");
    });

    backButton.addEventListener("click", () => {
        const index = stages.indexOf(currentStage);

        if (index <= 0) {
            showStage("home");
            return;
        }

        showStage(stages[index - 1]);
    });

    continueButton.addEventListener("click", () => {
        const selected = selections[currentStage];

        if (
            currentStage !== "resources" &&
            selected.size === 0
        ) {
            showError("Select at least one option.");
            return;
        }

        if (currentStage === "focus") {
            const availableResources =
                new Set(getResourceOptions());

            selections.resources = new Set(
                [...selections.resources].filter(
                    resource => availableResources.has(resource)
                )
            );
        }

        const index = stages.indexOf(currentStage);

        if (index < stages.length - 1) {
            showStage(stages[index + 1]);
            return;
        }

        showStage("duration");

    });

    // ============================================
    // SPRINT 20.2C
    // DURATION AND SESSION REVIEW
    // ============================================

    const durationScreen =
        document.getElementById("practiceDurationScreen");

    const reviewScreen =
        document.getElementById("practiceReviewScreen");

    const durationSlider =
        document.getElementById("practiceDurationSlider");

    const durationValue =
        document.getElementById("practiceDurationValue");

    const durationContinue =
        document.getElementById("practiceDurationContinue");

    const durationBack =
        document.getElementById("practiceDurationBack");

    const reviewSummary =
        document.getElementById("practiceReviewSummary");

    const activityOptions =
        document.getElementById("practiceActivityOptions");

    const reviewContinue =
        document.getElementById("practiceReviewContinue");

    const reviewBack =
        document.getElementById("practiceReviewBack");

    const reviewError =
        document.getElementById("practiceReviewError");

    const activityMap = {
        "Hitting": [
            "Tee work",
            "Dry swings",
            "Soft toss"
        ],
        "Fielding": [
            "Ground balls",
            "Fly balls",
            "Reaction work"
        ],
        "Throwing": [
            "Throwing accuracy",
            "Long toss",
            "Arm-care movements"
        ],
        "Base running": [
            "Starts",
            "Turns",
            "Acceleration"
        ],
        "Footwork": [
            "Agility patterns",
            "Lateral movement",
            "Balance drills"
        ]
    };

    // ============================================
    // SPRINT 20.4A
    // ADVISORY ACTIVITY COMPATIBILITY
    // ============================================

    const practiceActivityRequirements = {
        "Tee work": {
            spaces: ["Batting cage", "Indoor turf", "Backyard", "Open field"],
            resources: ["Bat", "Tee"]
        },
        "Dry swings": {
            spaces: ["Batting cage", "Indoor turf", "Gym", "Backyard", "Open field", "Indoor open space"],
            resources: ["Bat"]
        },
        "Soft toss": {
            spaces: ["Batting cage", "Indoor turf", "Backyard", "Open field"],
            resources: ["Bat", "Baseballs", "Partner"]
        },
        "Ground balls": {
            spaces: ["Infield", "Indoor turf", "Open field", "Backyard"],
            resources: ["Glove", "Baseballs"]
        },
        "Fly balls": {
            spaces: ["Outfield", "Open field"],
            resources: ["Glove", "Baseballs"]
        },
        "Reaction work": {
            spaces: ["Infield", "Indoor turf", "Gym", "Backyard", "Open field", "Indoor open space"],
            resources: ["Glove", "Baseballs"]
        },
        "Throwing accuracy": {
            spaces: ["Bullpen", "Infield", "Outfield", "Open field", "Backyard"],
            resources: ["Baseballs", "Target"]
        },
        "Long toss": {
            spaces: ["Outfield", "Open field"],
            resources: ["Glove", "Baseballs"]
        },
        "Arm-care movements": {
            spaces: ["Gym", "Indoor turf", "Indoor open space", "Backyard", "Open field"],
            resources: []
        },
        "Starts": {
            spaces: ["Infield", "Indoor turf", "Open field"],
            resources: []
        },
        "Turns": {
            spaces: ["Infield", "Indoor turf", "Open field"],
            resources: ["Bases"]
        },
        "Acceleration": {
            spaces: ["Infield", "Outfield", "Indoor turf", "Open field"],
            resources: []
        },
        "Agility patterns": {
            spaces: ["Gym", "Indoor turf", "Open field", "Indoor open space"],
            resources: ["Cones"]
        },
        "Lateral movement": {
            spaces: ["Gym", "Indoor turf", "Open field", "Indoor open space"],
            resources: []
        },
        "Balance drills": {
            spaces: ["Gym", "Indoor turf", "Backyard", "Open field", "Indoor open space"],
            resources: []
        }
    };

    function isPracticeActivityRecommended(activity) {
        const requirements = practiceActivityRequirements[activity];

        if (!requirements) {
            return false;
        }

        const spaceMatches = requirements.spaces.some(
            space => selections.space.has(space)
        );

        const resourcesMatch = requirements.resources.every(
            resource => selections.resources.has(resource)
        );

        return spaceMatches && resourcesMatch;
    }

    const selectedActivities = new Set();

    function getAvailableActivities() {
        return [
            ...new Set(
                [...selections.focus].flatMap(
                    focus => activityMap[focus] || []
                )
            )
        ];
    }

    function formatPracticeDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const remainder = minutes % 60;

        if (hours === 0) {
            return `${minutes} min`;
        }

        return remainder
            ? `${hours} hr ${remainder} min`
            : `${hours} hr`;
    }

    function showDuration() {
        currentStage = "duration";

        home.hidden = true;
        builder.hidden = true;
        durationScreen.hidden = false;
        reviewScreen.hidden = true;

        updateProgress(60);
    }

    function showReview() {
        currentStage = "review";

        home.hidden = true;
        builder.hidden = true;
        durationScreen.hidden = true;
        reviewScreen.hidden = false;

        updateProgress(80);

        const available = getAvailableActivities();

        for (const activity of [...selectedActivities]) {
            if (!available.includes(activity)) {
                selectedActivities.delete(activity);
            }
        }

        // Recommendations do not automatically select activities.
        // The athlete makes every activity selection explicitly.

        const duration = Number(durationSlider.value);

        reviewSummary.replaceChildren();

        const summary = document.createElement("p");

        summary.textContent = [
            [...selections.focus].join(", "),
            [...selections.space].join(", "),
            formatPracticeDuration(duration)
        ].join(" · ");

        reviewSummary.appendChild(summary);

        const historicalSuggestion =
            getHistoricalPracticeSuggestion();

        if (historicalSuggestion) {
            const suggestion = document.createElement("p");

            suggestion.className =
                "practice-historical-suggestion";

            const title = document.createElement("strong");

            title.textContent =
                `WORTH REVISITING: ${historicalSuggestion.name}`;

            const explanation = document.createElement("span");

            explanation.textContent =
                historicalSuggestion.completed === 0
                    ? "This activity appears in your recent Practice records, " +
                    "but has no recorded completions."
                    : "This activity has fewer recorded completions " +
                    "than some other activities in your recent Practice history.";

            suggestion.append(title, explanation);

            reviewSummary.appendChild(suggestion);
        }

        activityOptions.replaceChildren();

        available.forEach(activity => {
            const tile = document.createElement("button");

            tile.type = "button";
            tile.className = "practice-selection-tile";
            tile.textContent = activity;

            const recommended =
                isPracticeActivityRecommended(activity);

            tile.classList.toggle(
                "is-recommended",
                recommended
            );

            if (recommended) {
                const label = document.createElement("span");

                label.className = "practice-recommendation-label";
                label.textContent = "RECOMMENDED";
                label.setAttribute("aria-hidden", "true");

                tile.appendChild(label);

                tile.setAttribute(
                    "aria-label",
                    `${activity}, recommended for your available space and resources`
                );
            }

            const updateState = () => {
                tile.setAttribute(
                    "aria-pressed",
                    String(selectedActivities.has(activity))
                );
            };

            tile.addEventListener("click", () => {
                if (selectedActivities.has(activity)) {
                    selectedActivities.delete(activity);
                } else {
                    selectedActivities.add(activity);
                }

                updateState();
                updateReviewButton();
                reviewError.hidden = true;
            });

            updateState();
            activityOptions.appendChild(tile);
        });

        updateReviewButton();
    }

    // ============================================
    // SPRINT 20.5E
    // SESSION REVIEW ACTIVITY COUNTER
    // ============================================

    const practiceActivityCount =
        document.createElement("div");

    practiceActivityCount.id = "practiceActivityCount";
    practiceActivityCount.className = "practice-selection-count";

    practiceActivityCount.setAttribute(
        "aria-live",
        "polite"
    );

    // Attach after action-row construction.
    // The row is created later during initialisation.

    function updateReviewButton() {
        reviewContinue.textContent = "START SESSION ›";

        practiceActivityCount.textContent =
            `${selectedActivities.size} ACTIVITIES SELECTED`;
    }


    durationSlider.addEventListener("input", () => {
        const minutes = Number(durationSlider.value);

        durationValue.textContent =
            formatPracticeDuration(minutes);
    });

    durationContinue.addEventListener("click", () => {
        showReview();
    });

    durationBack.addEventListener("click", () => {
        durationScreen.hidden = true;
        showStage("resources");
    });

    reviewBack.addEventListener("click", () => {
        showDuration();
    });

    // ============================================
    // SPRINT 20.2D
    // PRACTICE SESSION CONSTRUCTION
    // ============================================

    // ============================================
    // SPRINT 20.3A
    // PRACTICE EXECUTION AND ACTIVITY STATES
    // ============================================

    let activePracticeSession = null;

    const executionScreen = document.createElement("div");
    executionScreen.id = "practiceExecutionScreen";
    executionScreen.className = "practice-screen";
    executionScreen.hidden = true;

    executionScreen.innerHTML = `
        <h2 class="practice-heading">
            Practice in progress
        </h2>

        <p id="practiceExecutionPosition"
           class="practice-description"></p>

        <div class="practice-home-card">
            <h3 id="practiceCurrentActivity"></h3>
            <p id="practiceExecutionContext"></p>
            <p id="practiceActivityState"></p>
        </div>

        <button type="button"
                id="practiceCompleteActivity"
                class="practice-primary-button">
            COMPLETE
        </button>

        <button type="button"
                id="practiceSkipActivity"
                class="practice-primary-button">
            SKIP ACTIVITY
        </button>

               <button type="button"
                id="practicePreviousActivity"
                class="practice-back-button">
            ← Previous activity
        </button>

        <button type="button"
                id="practiceExitSession"
                class="practice-back-button">
            EXIT PRACTICE
        </button>
    `;

    const completionScreen = document.createElement("div");
    completionScreen.id = "practiceCompletionScreen";
    completionScreen.className = "practice-screen";
    completionScreen.hidden = true;

    completionScreen.innerHTML = `
        <h2 class="practice-heading">
            Session complete.
        </h2>

        <div class="practice-home-card">
            <h3 id="practiceCompletionCount"></h3>
            <p id="practiceCompletionSummary"></p>
        </div>

        <button type="button"
                id="practiceReviewActivityStates"
                class="practice-back-button">
            ← Review activities
        </button>
    `;

    reviewScreen.insertAdjacentElement(
        "afterend",
        executionScreen
    );

    executionScreen.insertAdjacentElement(
        "afterend",
        completionScreen
    );

    const completeActivityButton =
        document.getElementById("practiceCompleteActivity");

    const skipActivityButton =
        document.getElementById("practiceSkipActivity");

    const previousActivityButton =
        document.getElementById("practicePreviousActivity");

    const reviewActivityStatesButton =
        document.getElementById("practiceReviewActivityStates");

    function renderPracticeActivity() {
        if (!activePracticeSession) {
            return;
        }

        const session = activePracticeSession;
        const index = session.currentActivityIndex;
        const activity = session.activities[index];

        if (!activity) {
            return;
        }

        document.getElementById(
            "practiceCurrentActivity"
        ).textContent = activity.name;

        document.getElementById(
            "practiceExecutionPosition"
        ).textContent =
            `Activity ${index + 1} of ${session.activities.length}`;

        document.getElementById(
            "practiceExecutionContext"
        ).textContent =
            `${formatPracticeDuration(session.plannedMinutes)} planned · ` +
            session.spaces.join(", ");

        document.getElementById(
            "practiceActivityState"
        ).textContent =
            `Status: ${activity.state}`;

        previousActivityButton.hidden = index === 0;

        completeActivityButton.textContent =
            activity.state === "complete"
                ? "COMPLETE ✓"
                : "COMPLETE";

        skipActivityButton.textContent =
            activity.state === "skipped"
                ? "SKIPPED"
                : "SKIP ACTIVITY";

        currentStage = "execution";

        home.hidden = true;
        builder.hidden = true;
        durationScreen.hidden = true;
        reviewScreen.hidden = true;
        completionScreen.hidden = true;
        executionScreen.hidden = false;

        updateProgress(90);
    }

    function showPracticeCompletion() {
        if (!activePracticeSession) {
            return;
        }

        const session = activePracticeSession;

        session.status = "complete";
        session.finishedAt = new Date().toISOString();

        const completedCount = session.activities.filter(
            activity => activity.state === "complete"
        ).length;

        const skippedCount = session.activities.filter(
            activity => activity.state === "skipped"
        ).length;

        document.getElementById(
            "practiceCompletionCount"
        ).textContent =
            `${completedCount} / ${session.activities.length} completed`;

        document.getElementById(
            "practiceCompletionSummary"
        ).textContent =
            `${skippedCount} skipped · ` +
            `${formatPracticeDuration(session.plannedMinutes)} planned`;

        currentStage = "complete";

        executionScreen.hidden = true;
        completionScreen.hidden = false;

        updateProgress(100);
    }

    // ============================================
    // SPRINT 20.5D
    // DIRECTIONAL ACTIVITY TRANSITIONS
    // ============================================

    let practiceTransitionRunning = false;

    const practiceReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    async function transitionPracticeActivity(direction, changeActivity) {
        if (practiceTransitionRunning) {
            return;
        }

        practiceTransitionRunning = true;

        const activityCard = executionScreen.querySelector(
            ".practice-home-card"
        );

        const shouldAnimate =
            activityCard &&
            !practiceReducedMotion.matches;

        const distance = direction === "forward"
            ? -36
            : 36;

        try {
            if (shouldAnimate) {
                const outgoing = activityCard.animate(
                    [
                        {
                            transform: "translateX(0)",
                            opacity: 1
                        },
                        {
                            transform: `translateX(${distance}px)`,
                            opacity: 0
                        }
                    ],
                    {
                        duration: 110,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                );

                await outgoing.finished;
                outgoing.cancel();
            }

            changeActivity();

            if (shouldAnimate && !executionScreen.hidden) {
                const incoming = activityCard.animate(
                    [
                        {
                            transform: `translateX(${-distance}px)`,
                            opacity: 0
                        },
                        {
                            transform: "translateX(0)",
                            opacity: 1
                        }
                    ],
                    {
                        duration: 110,
                        easing: "ease-out",
                        fill: "both"
                    }
                );

                await incoming.finished;
                incoming.cancel();
            }
        } catch (error) {
            // Ensure the activity remains usable if animation fails.
            if (activePracticeSession) {
                renderPracticeActivity();
            }
        } finally {
            practiceTransitionRunning = false;
        }
    }

    function markPracticeActivity(state) {
        if (
            !activePracticeSession ||
            activePracticeSession.status !== "active" ||
            practiceTransitionRunning
        ) {
            return;
        }

        const session = activePracticeSession;
        const index = session.currentActivityIndex;

        session.activities[index].state = state;

        transitionPracticeActivity("forward", () => {
            if (index < session.activities.length - 1) {
                session.currentActivityIndex = index + 1;
                renderPracticeActivity();
            } else {
                showPracticeCompletion();
            }
        });
    }

    completeActivityButton.addEventListener("click", () => {
        markPracticeActivity("complete");
    });

    skipActivityButton.addEventListener("click", () => {
        markPracticeActivity("skipped");
    });

    previousActivityButton.addEventListener("click", () => {
        if (
            !activePracticeSession ||
            activePracticeSession.status !== "active" ||
            practiceTransitionRunning
        ) {
            return;
        }

        if (activePracticeSession.currentActivityIndex > 0) {
            transitionPracticeActivity("backward", () => {
                activePracticeSession.currentActivityIndex--;
                renderPracticeActivity();
            });
        }
    });

    // ============================================
    // SPRINT 20.3C
    // ACTIVE PRACTICE CANCELLATION
    // ============================================

    // ============================================
    // SPRINT 20.3E
    // PERSISTENT PRACTICE CANCELLATION
    // ============================================

    const exitPracticeButton =
        document.getElementById("practiceExitSession");

    const practiceExperience =
        home.closest(".practice-experience");

    // Shared in-app confirmation panel.
    const confirmationPanel = document.createElement("div");

    confirmationPanel.id = "practiceConfirmationPanel";
    confirmationPanel.className = "practice-confirmation-panel";
    confirmationPanel.hidden = true;

    confirmationPanel.innerHTML = `
        <div class="practice-confirmation-card"
             role="dialog"
             aria-modal="true"
             aria-labelledby="practiceConfirmationTitle"
             aria-describedby="practiceConfirmationMessage">

            <h3 id="practiceConfirmationTitle">
                Discard this practice?
            </h3>

            <p id="practiceConfirmationMessage">
                Your unsaved progress will be lost.
                Nothing will be added to Practice History.
            </p>

            <button type="button"
                    id="practiceKeepSession"
                    class="practice-primary-button">
                KEEP SESSION
            </button>

            <button type="button"
                    id="practiceDiscardSession"
                    class="practice-confirmation-discard">
                DISCARD SESSION
            </button>

        </div>
    `;

    practiceExperience.appendChild(confirmationPanel);

    const keepSessionButton =
        document.getElementById("practiceKeepSession");

    const discardSessionButton =
        document.getElementById("practiceDiscardSession");

    let confirmationReturnFocus = null;

    function closePracticeConfirmation() {
        confirmationPanel.hidden = true;

        if (
            confirmationReturnFocus &&
            confirmationReturnFocus.isConnected
        ) {
            confirmationReturnFocus.focus();
        }

        confirmationReturnFocus = null;
    }

    function openPracticeConfirmation(trigger) {
        if (!activePracticeSession) {
            return;
        }

        confirmationReturnFocus = trigger;
        confirmationPanel.hidden = false;

        keepSessionButton.focus();
    }

    function discardPracticeSession() {
        activePracticeSession = null;

        confirmationPanel.hidden = true;
        confirmationReturnFocus = null;

        executionScreen.hidden = true;
        completionScreen.hidden = true;

        showStage("home");
        renderPracticeHistory();
    }

    keepSessionButton.addEventListener("click", () => {
        closePracticeConfirmation();
    });

    discardSessionButton.addEventListener("click", () => {
        discardPracticeSession();
    });

    confirmationPanel.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            event.preventDefault();
            closePracticeConfirmation();
            return;
        }

        if (event.key !== "Tab") {
            return;
        }

        const firstButton = keepSessionButton;
        const lastButton = discardSessionButton;

        if (event.shiftKey && document.activeElement === firstButton) {
            event.preventDefault();
            lastButton.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === lastButton
        ) {
            event.preventDefault();
            firstButton.focus();
        }
    });

    exitPracticeButton.addEventListener("click", () => {
        if (
            !activePracticeSession ||
            activePracticeSession.status !== "active"
        ) {
            return;
        }

        openPracticeConfirmation(exitPracticeButton);
    });

    // Cancellation during session planning.
    function createPlanningCancelButton(screen) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "practice-back-button";
        button.textContent = "CANCEL PRACTICE";

        button.addEventListener("click", () => {
            activePracticeSession = null;

            showStage("home");
            renderPracticeHistory();
        });

        screen.appendChild(button);
    }

    [
        builder,
        durationScreen,
        reviewScreen
    ].forEach(createPlanningCancelButton);

    // ============================================
    // SPRINT 20.5A
    // PRACTICE ACTION LAYOUT
    // ============================================

    function arrangePracticeActions(
        screen,
        secondaryButton,
        primaryButton,
        exitButton
    ) {
        const row = document.createElement("div");
        row.className = "practice-action-row";

        secondaryButton.classList.add(
            "practice-secondary-action"
        );

        primaryButton.classList.add(
            "practice-e2-primary"
        );

        row.append(
            secondaryButton,
            primaryButton
        );

        const footer = document.createElement("div");
        footer.className = "practice-action-footer";

        exitButton.classList.add(
            "practice-text-action"
        );

        footer.appendChild(exitButton);

        screen.append(row, footer);
    }

    // ============================================
    // SPRINT 20.5E
    // UNIFIED PRACTICE STAGE TRANSITIONS
    // ============================================

    let practiceStageTransitionRunning = false;
    let practiceStageTransitionBypass = false;

    const practiceStageMotionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const practiceStageNavigation = {
        practiceStartButton: "forward",
        practiceContinueButton: "forward",
        practiceBackButton: "backward",
        practiceDurationContinue: "forward",
        practiceDurationBack: "backward",
        practiceReviewContinue: "forward",
        practiceReviewBack: "backward",
        practiceReviewActivityStates: "backward"
    };

    function getVisiblePracticeScreen() {
        return [
            home,
            builder,
            durationScreen,
            reviewScreen,
            executionScreen,
            completionScreen
        ].find(screen => !screen.hidden) || null;
    }

    async function animatePracticeStage(
        element,
        direction,
        entering
    ) {
        if (
            !element ||
            practiceStageMotionPreference.matches
        ) {
            return;
        }

        const distance =
            direction === "forward" ? -36 : 36;

        const frames = entering
            ? [
                {
                    transform: `translateX(${-distance}px)`,
                    opacity: 0
                },
                {
                    transform: "translateX(0)",
                    opacity: 1
                }
            ]
            : [
                {
                    transform: "translateX(0)",
                    opacity: 1
                },
                {
                    transform: `translateX(${distance}px)`,
                    opacity: 0
                }
            ];

        const animation = element.animate(frames, {
            duration: 110,
            easing: entering ? "ease-out" : "ease-in",
            fill: "both"
        });

        try {
            await animation.finished;
        } finally {
            animation.cancel();
        }
    }

    document.getElementById("practice").addEventListener(
        "click",
        async event => {
            const button = event.target.closest("button");

            if (!button || practiceStageTransitionBypass) {
                return;
            }

            const direction =
                practiceStageNavigation[button.id];

            if (!direction) {
                return;
            }

            if (practiceStageTransitionRunning) {
                event.preventDefault();
                event.stopImmediatePropagation();
                return;
            }

            // Preserve existing selection validation.
            if (
                button === continueButton &&
                currentStage !== "resources" &&
                selections[currentStage].size === 0
            ) {
                return;
            }

            if (
                button === reviewContinue &&
                selectedActivities.size === 0
            ) {
                return;
            }

            const outgoing = getVisiblePracticeScreen();

            if (!outgoing) {
                return;
            }

            event.preventDefault();
            event.stopImmediatePropagation();

            practiceStageTransitionRunning = true;

            try {
                await animatePracticeStage(
                    outgoing,
                    direction,
                    false
                );

                practiceStageTransitionBypass = true;

                try {
                    button.click();
                } finally {
                    practiceStageTransitionBypass = false;
                }

                const incoming = getVisiblePracticeScreen();

                if (incoming && incoming !== outgoing) {
                    await animatePracticeStage(
                        incoming,
                        direction,
                        true
                    );
                }
            } catch (error) {
                console.error(
                    "Practice stage transition failed",
                    error
                );
            } finally {
                practiceStageTransitionRunning = false;
            }
        },
        true
    );

    const planningScreens = [
        {
            screen: builder,
            back: backButton,
            next: continueButton
        },
        {
            screen: durationScreen,
            back: durationBack,
            next: durationContinue
        },
        {
            screen: reviewScreen,
            back: reviewBack,
            next: reviewContinue
        }
    ];

    planningScreens.forEach(({ screen, back, next }) => {
        const cancel = [...screen.querySelectorAll("button")]
            .find(button =>
                button.textContent.trim() === "CANCEL PRACTICE"
            );

        if (!cancel) {
            return;
        }

        arrangePracticeActions(
            screen,
            back,
            next,
            cancel
        );
    });

    // Place the activity counter directly above
    // the Session Review action row.
    const reviewActionRow = reviewContinue.closest(
        ".practice-action-row"
    );

    if (reviewActionRow) {
        reviewActionRow.insertAdjacentElement(
            "beforebegin",
            practiceActivityCount
        );
    }

    const executionActions = document.createElement("div");
    executionActions.className = "practice-action-row";

    skipActivityButton.classList.add(
        "practice-secondary-action"
    );

    completeActivityButton.classList.add(
        "practice-e2-primary"
    );

    executionActions.append(
        skipActivityButton,
        completeActivityButton
    );

    const executionFooter = document.createElement("div");
    executionFooter.className = "practice-action-footer";

    exitPracticeButton.classList.add(
        "practice-text-action"
    );

    executionFooter.appendChild(exitPracticeButton);

    previousActivityButton.classList.add(
        "practice-text-action",
        "practice-previous-action"
    );

    executionScreen.append(
        executionActions,
        previousActivityButton,
        executionFooter
    );

    // Completed sessions may be discarded before saving.
    const discardCompletedButton =
        document.createElement("button");

    discardCompletedButton.type = "button";
    discardCompletedButton.className = "practice-back-button";
    discardCompletedButton.textContent = "DISCARD SESSION";

    completionScreen.appendChild(discardCompletedButton);

    reviewActivityStatesButton.style.display = "block";
    discardCompletedButton.style.display = "block";


    discardCompletedButton.addEventListener("click", () => {
        if (
            !activePracticeSession ||
            activePracticeSession.status !== "complete"
        ) {
            return;
        }

        openPracticeConfirmation(discardCompletedButton);
    });

    // ============================================
    // SPRINT 20.3B
    // LOCAL PRACTICE HISTORY
    // ============================================

    const PRACTICE_HISTORY_KEY = "readyPracticeHistory";

    function getPracticeHistory() {
        try {
            const records = JSON.parse(
                localStorage.getItem(PRACTICE_HISTORY_KEY) || "[]"
            );

            if (!Array.isArray(records)) {
                throw new Error("Invalid Practice history");
            }

            return records;
        } catch (error) {
            console.error(
                "Practice history could not be read",
                error
            );

            return null;
        }
    }

    // ============================================
    // SPRINT 20.4B
    // HISTORICAL PRACTICE ACTIVITY ANALYSIS
    // ============================================

    const PRACTICE_ANALYSIS_SESSION_LIMIT = 10;
    const PRACTICE_ANALYSIS_MIN_SESSIONS = 3;

    function analysePracticeActivityHistory(history) {
        if (!Array.isArray(history)) {
            return {
                available: false,
                reason: "History unavailable",
                sessionsAnalysed: 0,
                activities: []
            };
        }

        const validSessions = history
            .filter(session =>
                session &&
                Number.isFinite(Date.parse(session.finishedAt)) &&
                Array.isArray(session.activities)
            )
            .sort((a, b) =>
                Date.parse(b.finishedAt) -
                Date.parse(a.finishedAt)
            )
            .slice(0, PRACTICE_ANALYSIS_SESSION_LIMIT);

        const activityCounts = new Map();

        validSessions.forEach(session => {
            session.activities.forEach(activity => {
                if (
                    !activity ||
                    typeof activity.name !== "string" ||
                    !activity.name.trim()
                ) {
                    return;
                }

                const name = activity.name.trim();

                if (!activityCounts.has(name)) {
                    activityCounts.set(name, {
                        name,
                        completed: 0,
                        skipped: 0
                    });
                }

                const counts = activityCounts.get(name);

                if (activity.state === "complete") {
                    counts.completed++;
                } else if (activity.state === "skipped") {
                    counts.skipped++;
                }
            });
        });

        const sessionsWithCompletions = validSessions.filter(
            session => session.activities.some(
                activity => activity?.state === "complete"
            )
        ).length;

        const sufficientHistory =
            sessionsWithCompletions >=
            PRACTICE_ANALYSIS_MIN_SESSIONS;

        const activities = [...activityCounts.values()]
            .sort((a, b) =>
                a.completed - b.completed ||
                a.name.localeCompare(b.name)
            );

        const maximumCompletions = activities.reduce(
            (maximum, activity) =>
                Math.max(maximum, activity.completed),
            0
        );

        return {
            available: sufficientHistory,
            reason: sufficientHistory
                ? null
                : "Insufficient completed Practice history",
            sessionsAnalysed: validSessions.length,
            sessionsWithCompletions,
            activities: activities.map(activity => ({
                ...activity,
                comparativelyUnderrepresented:
                    sufficientHistory &&
                    maximumCompletions > 0 &&
                    activity.completed < maximumCompletions
            }))
        };
    }

    // Read-only diagnostic for Sprint 20.4B validation.
    window.inspectPracticeActivityHistory = function () {
        return analysePracticeActivityHistory(
            getPracticeHistory()
        );
    };

    // ============================================
    // SPRINT 20.4C
    // HISTORICAL PRACTICE SUGGESTIONS
    // ============================================

    function getHistoricalPracticeSuggestion() {
        const analysis = analysePracticeActivityHistory(
            getPracticeHistory()
        );

        if (!analysis.available) {
            return null;
        }

        const availableActivities = getAvailableActivities();

        const candidates = analysis.activities
            .filter(activity =>
                activity.comparativelyUnderrepresented &&
                availableActivities.includes(activity.name) &&
                isPracticeActivityRecommended(activity.name)
            )
            .sort((a, b) =>
                a.completed - b.completed ||
                a.name.localeCompare(b.name)
            );

        if (candidates.length === 0) {
            return null;
        }

        const candidate = candidates[0];

        return {
            name: candidate.name,
            completed: candidate.completed,
            skipped: candidate.skipped,
            sessionsAnalysed: analysis.sessionsAnalysed
        };
    }

    // ============================================
    // SPRINT 20.3C
    // COMPACT PRACTICE HISTORY
    // ============================================

    let practiceHistoryExpanded = false;

    function renderPracticeHistory() {
        const history = getPracticeHistory();

        // Update the Practice Home observation.
        if (practiceHomeDescription) {
            const analysis =
                analysePracticeActivityHistory(history);

            const candidate = analysis.available
                ? analysis.activities.find(activity =>
                    activity.comparativelyUnderrepresented
                )
                : null;

            if (candidate) {
                practiceHomeDescription.textContent =
                    candidate.completed === 0
                        ? `${candidate.name} appears in your recent Practice records, ` +
                        "but has no recorded completions."
                        : `${candidate.name} has received less recorded attention ` +
                        "than some other activities recently.";
            } else {
                practiceHomeDescription.textContent =
                    "Choose your focus, spaces and resources " +
                    "to build a purposeful session.";
            }
        }

        const historyCard = home.querySelector(
            ".practice-home-card:last-of-type"
        );

        if (!historyCard) {
            return;
        }

        let output = document.getElementById(
            "practiceHistoryRecords"
        );

        if (!output) {
            output = document.createElement("div");
            output.id = "practiceHistoryRecords";
            historyCard.appendChild(output);
        }

        output.replaceChildren();

        if (history === null) {
            output.textContent =
                "Practice history is unavailable.";
            return;
        }

        if (history.length === 0) {
            output.textContent =
                "No recorded sessions yet.";
            return;
        }

        const sortedHistory = [...history].sort(
            (a, b) =>
                Date.parse(b.finishedAt) -
                Date.parse(a.finishedAt)
        );

        const visibleHistory = practiceHistoryExpanded
            ? sortedHistory
            : sortedHistory.slice(0, 3);

        visibleHistory.forEach(record => {
            const entry = document.createElement("div");
            entry.className = "practice-history-entry";

            const title = document.createElement("strong");

            title.textContent =
                record.focuses.join(", ");

            const details = document.createElement("p");

            const completed = record.activities.filter(
                activity => activity.state === "complete"
            ).length;

            details.textContent =
                `${new Date(record.finishedAt).toLocaleDateString("en-CA")} · ` +
                `${completed}/${record.activities.length} completed · ` +
                `${formatPracticeDuration(record.plannedMinutes)} planned`;

            entry.append(title, details);
            output.appendChild(entry);
        });

        if (sortedHistory.length > 3) {
            const toggle = document.createElement("button");

            toggle.type = "button";
            toggle.className = "practice-back-button";

            toggle.textContent = practiceHistoryExpanded
                ? "SHOW RECENT"
                : "VIEW ALL";

            toggle.setAttribute(
                "aria-expanded",
                String(practiceHistoryExpanded)
            );

            toggle.addEventListener("click", () => {
                practiceHistoryExpanded =
                    !practiceHistoryExpanded;

                renderPracticeHistory();
            });

            output.appendChild(toggle);
        }
    }

    // ============================================
    // SPRINT 21.1B-1
    // PRACTICE HISTORY CLOUD SYNCHRONISATION
    // ============================================

    function mergePracticeHistories(local, cloud) {
        const recordsById = new Map();

        const now = Date.now();
        const retentionCutoff =
            now - 365 * 24 * 60 * 60 * 1000;

        for (const record of [...cloud, ...local]) {
            if (
                !record ||
                typeof record.id !== "string" ||
                !record.id ||
                !Array.isArray(record.activities)
            ) {
                continue;
            }

            const finishedAt = Date.parse(record.finishedAt);

            if (
                !Number.isFinite(finishedAt) ||
                finishedAt < retentionCutoff ||
                finishedAt > now
            ) {
                continue;
            }

            const previous = recordsById.get(record.id);

            if (
                !previous ||
                finishedAt > Date.parse(previous.finishedAt)
            ) {
                recordsById.set(record.id, record);
            }
        }

        return [...recordsById.values()].sort(
            (a, b) =>
                Date.parse(b.finishedAt) -
                Date.parse(a.finishedAt)
        );
    }

    let practiceSyncPromise = Promise.resolve();

    function synchronisePracticeHistory() {
        const operation = practiceSyncPromise
            .catch(() => { })
            .then(async () => {
                const local = getPracticeHistory();

                if (local === null) {
                    throw new Error(
                        "Local Practice history is unavailable."
                    );
                }

                if (
                    typeof window.loadREADYPracticeHistory !==
                    "function" ||
                    typeof window.saveREADYPracticeHistory !==
                    "function"
                ) {
                    throw new Error(
                        "Practice cloud storage is unavailable."
                    );
                }

                const cloud =
                    await window.loadREADYPracticeHistory();

                const merged = mergePracticeHistories(
                    local,
                    cloud ?? []
                );

                // Cloud write must succeed before replacing
                // the local history with the merged records.
                await window.saveREADYPracticeHistory(merged);

                localStorage.setItem(
                    PRACTICE_HISTORY_KEY,
                    JSON.stringify(merged)
                );

                renderPracticeHistory();

                return merged;
            });

        practiceSyncPromise = operation;
        return operation;
    }

    window.synchroniseREADYPracticeHistory =
        synchronisePracticeHistory

    // ============================================
    // SPRINT 21.1B-3
    // ATHLETE INTELLIGENCE PRACTICE EVIDENCE
    // ============================================

    window.getREADYPracticeEvidence = function () {
        const history = getPracticeHistory();

        if (history === null) {
            return {
                available: false,
                reason: "Practice history unavailable",
                records: []
            };
        }

        const now = Date.now();
        const cutoff = now - 365 * 86400000;

        const records = history
            .filter(record => {
                if (
                    !record ||
                    typeof record.id !== "string" ||
                    !Array.isArray(record.activities)
                ) {
                    return false;
                }

                const timestamp =
                    Date.parse(record.finishedAt);

                return Number.isFinite(timestamp) &&
                    timestamp >= cutoff &&
                    timestamp <= now;
            })
            .map(record => structuredClone(record));

        return {
            available: true,
            reason: null,
            records
        };
    };


    function savePracticeSession() {
        if (
            !activePracticeSession ||
            activePracticeSession.status !== "complete"
        ) {
            return;
        }

        const history = getPracticeHistory();

        if (history === null) {
            alert(
                "Practice history could not be read. Session not saved."
            );
            return;
        }

        const session = activePracticeSession;

        const record = {
            id: session.startedAt,
            startedAt: session.startedAt,
            finishedAt: session.finishedAt,
            plannedMinutes: session.plannedMinutes,
            focuses: [...session.focuses],
            spaces: [...session.spaces],
            resources: [...session.resources],
            activities: session.activities.map(activity => ({
                id: activity.id,
                name: activity.name,
                state: activity.state
            }))
        };

        const updatedHistory = history.filter(
            existing => existing.id !== record.id
        );

        updatedHistory.unshift(record);

        try {
            localStorage.setItem(
                PRACTICE_HISTORY_KEY,
                JSON.stringify(updatedHistory)
            );
        } catch (error) {
            console.error(
                "Practice history save failed",
                error
            );
            alert("Practice session could not be saved.");
            return;
        }

        // Preserve the successful local save even if
        // OneDrive synchronisation subsequently fails.
        synchronisePracticeHistory()
            .then(() => {
                console.log(
                    "Practice history synchronised with OneDrive."
                );
            })
            .catch(error => {
                console.error(
                    "Practice history cloud sync failed; local history retained.",
                    error
                );
            });

        activePracticeSession = null;

        completionScreen.hidden = true;
        executionScreen.hidden = true;

        showStage("home");
        renderPracticeHistory();
    }

    const savePracticeButton =
        document.createElement("button");

    savePracticeButton.type = "button";
    savePracticeButton.id = "practiceSaveSession";
    savePracticeButton.className = "practice-primary-button";
    savePracticeButton.textContent = "SAVE SESSION";

    // ============================================
    // SPRINT 20.5A
    // COMPLETION ACTION LAYOUT
    // ============================================

    savePracticeButton.classList.add(
        "practice-e2-primary"
    );

    reviewActivityStatesButton.classList.add(
        "practice-secondary-action"
    );

    discardCompletedButton.classList.add(
        "practice-secondary-action"
    );

    const completionActions = document.createElement("div");
    completionActions.className = "practice-action-row";

    completionActions.append(
        reviewActivityStatesButton,
        discardCompletedButton
    );

    completionScreen.append(
        savePracticeButton,
        completionActions
    );

    savePracticeButton.addEventListener(
        "click",
        savePracticeSession
    );

    reviewActivityStatesButton.addEventListener("click", () => {
        if (!activePracticeSession) {
            return;
        }

        activePracticeSession.status = "active";
        activePracticeSession.finishedAt = null;

        activePracticeSession.currentActivityIndex =
            activePracticeSession.activities.length - 1;

        renderPracticeActivity();
    });

    renderPracticeHistory();

    reviewContinue.addEventListener("click", () => {
        if (selectedActivities.size === 0) {
            reviewError.textContent =
                "Select at least one activity.";
            reviewError.hidden = false;
            return;
        }

        const availableActivities =
            getAvailableActivities();

        const activities = availableActivities
            .filter(activity => selectedActivities.has(activity))
            .map((name, index) => ({
                id: index + 1,
                name,
                state: "pending"
            }));

        const plannedMinutes =
            Number(durationSlider.value);

        if (
            !Number.isFinite(plannedMinutes) ||
            plannedMinutes < 5 ||
            plannedMinutes > 240 ||
            plannedMinutes % 5 !== 0 ||
            activities.length === 0
        ) {
            reviewError.textContent =
                "Session information is invalid. Review your selections.";
            reviewError.hidden = false;
            return;
        }

        activePracticeSession = {
            startedAt: new Date().toISOString(),
            finishedAt: null,
            plannedMinutes,
            focuses: [...selections.focus],
            spaces: [...selections.space],
            resources: [...selections.resources],
            activities,
            currentActivityIndex: 0,
            status: "active"
        };

        reviewError.hidden = true;

        renderPracticeActivity();
    });

    // Extend existing stage navigation without
    // changing Focus, Space or Resource behaviour.
    const originalShowStage = showStage;

    showStage = function (stage) {
        if (stage === "duration") {
            showDuration();
            return;
        }

        if (stage === "review") {
            showReview();
            return;
        }

        durationScreen.hidden = true;
        reviewScreen.hidden = true;

        originalShowStage(stage);
    };

    showStage("home");
}
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialisePracticeFoundation,
        { once: true }
    );
} else {
    initialisePracticeFoundation();
}

window.showTab = showTab;

window.generateReport =
    generateReport;

window.exportData =
    exportData;

window.importData =
    importData;

// ============================================
// WORKOUT RENDERING
// ============================================

async function build() {
    const workoutContainer =
        document.getElementById("workouts");

    // Sprint 17.2A: Seven-day programme foundation.
    // An unassigned day is not necessarily a rest day.
    const workoutWeek = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday"
    ];

    const workoutDays = workoutWeek.map(day => ({
        day,
        exercises: ex[day] ?? [],
        assigned: Array.isArray(ex[day]) &&
            ex[day].length > 0
    }));

    // Sprint 17.2A: Seven-day selection.
    const dayNavigation = document.createElement("nav");
    dayNavigation.className = "workout-day-navigation";
    dayNavigation.setAttribute(
        "aria-label",
        "Select workout day"
    );

    const daySections = new Map();
    const dayButtons = new Map();

    const today = new Date()
        .toLocaleDateString("en-CA", {
            weekday: "long"
        })
        .toLowerCase();

    let selectedWorkoutDay = today;
    let workoutNavigationLocked = false;

    function selectWorkoutDay(day, force = false) {
        if (!daySections.has(day)) {
            return;
        }

        if (workoutNavigationLocked && !force) {
            return;
        }

        selectedWorkoutDay = day;

        daySections.forEach((section, key) => {
            const selected = key === day;
            section.hidden = !selected;
            section.open = selected;
        });

        dayButtons.forEach((button, key) => {
            const selected = key === day;

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

            button.disabled =
                workoutNavigationLocked && !selected;
        });
    }

    workoutDays.forEach(({ day, exercises, assigned }) => {
        const dayButton = document.createElement("button");
        dayButton.type = "button";
        dayButton.className = "workout-day-button";
        dayButton.textContent = day.slice(0, 3).toUpperCase();
        dayButton.dataset.day = day;
        dayButton.dataset.assigned = String(assigned);

        dayButton.addEventListener("click", () => {
            selectWorkoutDay(day);
        });

        dayNavigation.appendChild(dayButton);
        dayButtons.set(day, dayButton);

        const daySection =
            document.createElement("details");

        daySection.dataset.workoutDay = day;
        daySection.innerHTML =
            `<summary>${day.toUpperCase()}</summary>`;

        if (!assigned) {
            const emptyState = document.createElement("p");
            emptyState.className = "workout-day-empty";
            emptyState.textContent =
                "No workout assigned for this day.";
            daySection.appendChild(emptyState);
        }

        daySections.set(day, daySection);

        // Sprint 16.2A:
        // Only one workout day may remain expanded.
        daySection.addEventListener("toggle", () => {
            if (!daySection.open) {
                return;
            }

            workoutContainer
                .querySelectorAll(":scope > details")
                .forEach(otherDay => {
                    if (otherDay !== daySection) {
                        otherDay.open = false;
                    }
                });
        });

        exercises.forEach((exercise, index) => {

            const card =
                document.createElement("div");

            card.className = "exercise";

            let setInputs = "";

            for (let setNumber = 1; setNumber <= exercise.sets; setNumber++) {
                setInputs += `
        <label class="exercise-set-entry">
            <span class="exercise-set-number">${setNumber}</span>
            <input
                type="text"
                ${exercise.type === "reps" ? 'inputmode="numeric"' : ""}
                data-k="${day}_${exercise.id}_${setNumber}"
                aria-label="Set ${setNumber}"
            >
        </label>
    `;
            }

            const variantClass =
                `variant-${index % 4}`;

            card.innerHTML = `
<details class="exercise-details">

    <summary class="exercise-summary ${variantClass}">
        ${exercise.name}
    </summary>

    <div class="exercise-identity ${variantClass}">

        <div class="exercise-instructions">
            ${exercise.instructions}
        </div>

       <div class="exercise-meta">

   <div class="exercise-meta-pill exercise-target-pill">
    <svg
        class="exercise-meta-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path d="M12 2 3 7l9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
    </svg>
    <span class="exercise-meta-value">
        ${exercise.targetValue ?? exercise.sets}
    </span>
    <span class="exercise-meta-unit">
        ${exercise.targetUnit ?? "sets"}
    </span>
</div>

    <div class="exercise-meta-pill exercise-duration-pill">
    <svg
        class="exercise-meta-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
    <span class="exercise-meta-value">
        ${formatEstimatedDuration(
                estimateExerciseSeconds(exercise)
            )}
    </span>
</div>

</div>

    </div>

    <div class="exercise-data">
    <div class="exercise-sets">
        <div class="exercise-sets-heading">SETS</div>
        <div class="exercise-sets-grid">
            ${setInputs}
        </div>
    </div>

    <div class="exercise-rpe">
        <label>
            Difficulty:
            <span class="rpe-value">5</span>
        </label>
        <input
            type="range"
            min="1"
            max="10"
            value="5"
            data-k="${day}_${exercise.id}_rpe"
            class="rpe-slider"
        >
    </div>

    <div class="exercise-notes">
        <textarea
            data-k="${day}_${exercise.id}_notes"
            placeholder="Add exercise notes..."
            aria-label="Exercise notes"
        ></textarea>
    </div>

          <div class="exercise-complete">
          <input
              type="checkbox"
              class="exercise-completion-state"
              data-k="${day}_${exercise.id}_done"
              hidden
          >

          <input
              type="checkbox"
              class="exercise-skipped-state"
              data-k="${day}_${exercise.id}_skipped"
              hidden
          >

          <button
              type="button"
              class="exercise-skip-button"
          >
              Skip Exercise
          </button>

          <button
              type="button"
              class="exercise-complete-button"
          >
              <span class="exercise-complete-button-label">
                  Complete
              </span>
              <span
                  class="exercise-complete-button-icon"
                  aria-hidden="true"
              >›</span>
          </button>
      </div>
</div>


</details>
`;

            // ============================================
            // SPRINT 16.3B
            // EXERCISE PROGRESSION AND STATE MANAGEMENT
            // ============================================

            card.dataset.exerciseIndex = String(index);

            const exerciseDetails =
                card.querySelector(".exercise-details");

            const exerciseSummary =
                card.querySelector(".exercise-summary");

            const completionCheckbox =
                card.querySelector(".exercise-completion-state");
            const skippedCheckbox =
                card.querySelector(".exercise-skipped-state");
            const completionButton =
                card.querySelector(".exercise-complete-button");
            const skipButton =
                card.querySelector(".exercise-skip-button");

            if (
                exerciseDetails &&
                exerciseSummary &&
                completionCheckbox &&
                skippedCheckbox &&
                completionButton &&
                skipButton
            ) {
                const statusIcon = document.createElement("span");
                statusIcon.className = "exercise-status-icon";
                statusIcon.setAttribute("aria-hidden", "true");
                exerciseSummary.appendChild(statusIcon);

                if (!daySection.dataset.furthestExercise) {
                    daySection.dataset.furthestExercise = "-1";
                }

                const updateDayStates = () => {
                    const furthest = Number(
                        daySection.dataset.furthestExercise
                    );

                    daySection
                        .querySelectorAll(".exercise")
                        .forEach(exerciseCard => {
                            const exerciseIndex = Number(
                                exerciseCard.dataset.exerciseIndex
                            );
                            const completedField =
                                exerciseCard.querySelector(
                                    ".exercise-completion-state"
                                );
                            const skippedField =
                                exerciseCard.querySelector(
                                    ".exercise-skipped-state"
                                );
                            const icon =
                                exerciseCard.querySelector(
                                    ".exercise-status-icon"
                                );
                            const completeAction =
                                exerciseCard.querySelector(
                                    ".exercise-complete-button"
                                );
                            const skipAction =
                                exerciseCard.querySelector(
                                    ".exercise-skip-button"
                                );

                            if (
                                !completedField ||
                                !skippedField ||
                                !icon ||
                                !completeAction ||
                                !skipAction
                            ) {
                                return;
                            }

                            // Completion takes precedence if stored
                            // values are unexpectedly inconsistent.
                            if (completedField.checked &&
                                skippedField.checked) {
                                skippedField.checked = false;
                            }

                            const state = completedField.checked
                                ? "complete"
                                : skippedField.checked
                                    ? "skipped"
                                    : exerciseIndex < furthest
                                        ? "outstanding"
                                        : "pending";

                            exerciseCard.dataset.exerciseState = state;

                            const symbols = {
                                pending: "▶",
                                complete: "✓",
                                outstanding: "!",
                                skipped: "»"
                            };

                            const titles = {
                                pending: "Ready",
                                complete: "Completed",
                                outstanding: "To finish",
                                skipped: "Skipped"
                            };

                            icon.textContent = symbols[state];
                            icon.title = titles[state];

                            completeAction.hidden =
                                state === "complete";
                            skipAction.hidden =
                                state === "complete" ||
                                state === "skipped";
                        });
                };

                const advanceToNext = () => {
                    exerciseDetails.open = false;

                    const nextCard = card.nextElementSibling;
                    const nextDetails = nextCard?.querySelector(
                        ".exercise-details"
                    );

                    if (nextDetails) {
                        nextDetails.open = true;
                    }
                };

                exerciseDetails.addEventListener("toggle", () => {
                    if (!exerciseDetails.open) {
                        return;
                    }

                    daySection.dataset.furthestExercise = String(
                        Math.max(
                            Number(daySection.dataset.furthestExercise),
                            index
                        )
                    );

                    workoutContainer
                        .querySelectorAll(".exercise-details")
                        .forEach(otherExercise => {
                            if (otherExercise !== exerciseDetails) {
                                otherExercise.open = false;
                            }
                        });

                    updateDayStates();
                });

                completionButton.addEventListener("click", () => {
                    if (completionCheckbox.checked) {
                        return;
                    }

                    skippedCheckbox.checked = false;
                    completionCheckbox.checked = true;

                    completionCheckbox.dispatchEvent(
                        new Event("input", { bubbles: true })
                    );

                    updateDayStates();
                    advanceToNext();
                });

                skipButton.addEventListener("click", () => {
                    if (completionCheckbox.checked ||
                        skippedCheckbox.checked) {
                        return;
                    }

                    skippedCheckbox.checked = true;

                    skippedCheckbox.dispatchEvent(
                        new Event("input", { bubbles: true })
                    );

                    updateDayStates();
                    advanceToNext();
                });
            }

            daySection.appendChild(card);

        });

        // Sprint 17.3B-2:
        // N1 navigation replaces the legacy
        // bottom-of-day collapse control.

        workoutContainer.appendChild(daySection);
    });

    // Position weekday navigation directly beneath
    // the READY header, above the Workout hero.
    const workoutHero =
        document.getElementById("workoutHero");

    if (workoutHero) {
        workoutContainer.insertBefore(
            dayNavigation,
            workoutHero
        );
    }

    // Initially display today's workout day.
    selectWorkoutDay(today);

    // ============================================
    // SPRINT 11.2C
    // DYNAMIC WORKOUT MISSION BRIEF
    // ============================================
    const workoutMissions = {

        monday: {
            title: "LOWER BODY DEVELOPMENT",
            focus: [
                "Power",
                "Stability",
                "Movement Quality"
            ],
            description:
                "Develop explosive lower-body power, balance and athletic movement quality."
        },

        tuesday: {
            title: "UPPER BODY DEVELOPMENT",
            focus: [
                "Strength",
                "Stability",
                "Arm Care"
            ],
            description:
                "Develop upper-body strength while supporting shoulder and forearm health."
        },

        thursday: {
            title: "CONDITIONING & RECOVERY",
            focus: [
                "Conditioning",
                "Mobility",
                "Recovery"
            ],
            description:
                "Build conditioning capacity while maintaining mobility and recovery."
        },

        saturday: {
            title: "SPEED DEVELOPMENT",
            focus: [
                "Acceleration",
                "Agility",
                "Baseball Movement"
            ],
            description:
                "Develop acceleration, change of direction and baseball-specific movement."
        }
    };

    const mission =
        workoutMissions[today];
    const scheduledExercises =
        ex[today] || [];

    // ============================================
    // SPRINT 19.2C
    // LOCKER TODAY PROGRAMME
    // ============================================
    const lockerTodayTitle =
        document.getElementById("lockerTodayTitle");

    const lockerTodayDescription =
        document.getElementById("lockerTodayDescription");

    if (lockerTodayTitle && lockerTodayDescription) {
        if (mission) {
            lockerTodayTitle.textContent =
                mission.title;

            lockerTodayDescription.textContent =
                mission.description;
        } else {
            lockerTodayTitle.textContent =
                "NO SCHEDULED TRAINING";

            lockerTodayDescription.textContent =
                "No workout assigned today.";
        }
    }

    const heroTitle =
        document.getElementById(
            "workoutHeroTitle"
        );

    const heroFocus =
        document.getElementById(
            "workoutHeroFocus"
        );

    const heroCount =
        document.getElementById(
            "workoutHeroCount"
        );

    const heroDuration =
        document.getElementById(
            "workoutHeroDuration"
        );

    const heroDescription =
        document.getElementById(
            "workoutHeroDescription"
        );

    if (mission) {

        if (heroTitle) {
            heroTitle.textContent =
                mission.title;
        }

        if (heroFocus) {

            heroFocus.replaceChildren();

            mission.focus.forEach(
                focusArea => {

                    const pill =
                        document.createElement(
                            "span"
                        );

                    pill.className =
                        "workout-focus-pill";

                    pill.textContent =
                        focusArea;

                    heroFocus.appendChild(
                        pill
                    );
                }
            );

            heroFocus.hidden = false;
        }

        if (heroCount) {
            heroCount.textContent =
                `${scheduledExercises.length} Exercises`;
        }

        if (heroDuration) {
            const estimatedSeconds =
                estimateWorkoutSeconds(
                    scheduledExercises
                );

            heroDuration.textContent =
                formatEstimatedDuration(
                    estimatedSeconds
                );
        }

        if (heroDescription) {
            heroDescription.textContent =
                mission.description;
        }

    } else {

        if (heroTitle) {
            heroTitle.textContent =
                "NO SCHEDULED TRAINING";
        }

        if (heroFocus) {
            heroFocus.replaceChildren();
            heroFocus.hidden = true;
        }

        if (heroCount) {
            heroCount.textContent = "";
        }

        if (heroDuration) {
            heroDuration.textContent = "";
        }

        if (heroDescription) {
            heroDescription.textContent =
                "No workout is scheduled today. You can still access any workout below.";
        }
    }

    // ============================================
    // SPRINT 11.2E
    // START WORKOUT BEHAVIOUR
    // ============================================

    const startWorkoutButton =
        document.getElementById(
            "startWorkoutButton"
        );

    // Sprint 17.3C:
    // The selected programme is independent
    // of the actual calendar day.
    const getSelectedWorkoutSection = () =>
        daySections.get(selectedWorkoutDay) ?? null;

    const selectedWorkoutIsAssigned = () =>
        (ex[selectedWorkoutDay]?.length ?? 0) > 0;

    const finishWorkoutButton =
        document.getElementById("finishWorkoutButton");

    let workoutStartedAt = null;
    let activeWorkoutDay = null;
    let activeWorkoutSection = null;

    function updateStartAvailability() {
        if (startWorkoutButton) {
            startWorkoutButton.disabled =
                workoutNavigationLocked ||
                !selectedWorkoutIsAssigned();
        }
    }

    dayButtons.forEach(button => {
        button.addEventListener(
            "click",
            updateStartAvailability
        );
    });

    updateStartAvailability();

    if (startWorkoutButton) {
        startWorkoutButton.addEventListener("click", () => {
            if (
                workoutNavigationLocked ||
                !selectedWorkoutIsAssigned()
            ) {
                return;
            }

            const section = getSelectedWorkoutSection();
            if (!section) {
                return;
            }

            activeWorkoutDay = selectedWorkoutDay;
            activeWorkoutSection = section;
            workoutStartedAt = new Date();

            workoutNavigationLocked = true;
            selectWorkoutDay(activeWorkoutDay, true);
            updateStartAvailability();

            if (finishWorkoutButton) {
                activeWorkoutSection.appendChild(
                    finishWorkoutButton
                );
                finishWorkoutButton.hidden = false;
                finishWorkoutButton.disabled = false;
            }

            activeWorkoutSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }


    // ============================================
    // SPRINT 15.2A
    // HISTORICAL WORKOUT CAPTURE
    // ============================================
    const WORKOUT_HISTORY_KEY = "readyWorkoutHistory";
    const WORKOUT_RETENTION_DAYS = 365;
    const WORKOUT_MAX_RECORDS = 365;

    function getWorkoutHistory() {
        try {
            const stored = JSON.parse(
                localStorage.getItem(WORKOUT_HISTORY_KEY) || "[]"
            );

            if (!Array.isArray(stored)) {
                throw new Error(
                    "Workout history must be an array"
                );
            }

            return stored;
        } catch (error) {
            console.error(
                "Workout history could not be read",
                error
            );
            return null;
        }
    }

    // ============================================
    // SPRINT 21.1B-3
    // ATHLETE INTELLIGENCE WORKOUT EVIDENCE
    // ============================================

    window.getREADYWorkoutEvidence = function () {
        const history = getWorkoutHistory();

        if (history === null) {
            return {
                available: false,
                reason: "Workout history unavailable",
                records: []
            };
        }

        const now = Date.now();
        const cutoff = now - 365 * 86400000;

        const records = history
            .filter(record => {
                if (
                    !record ||
                    typeof record.id !== "string" ||
                    typeof record.workout !== "string" ||
                    !Array.isArray(record.exercises)
                ) {
                    return false;
                }

                const timestamp =
                    Date.parse(record.finishedAt);

                return Number.isFinite(timestamp) &&
                    timestamp >= cutoff &&
                    timestamp <= now;
            })
            .map(record => structuredClone(record));

        return {
            available: true,
            reason: null,
            records
        };
    };

    function limitWorkoutHistory(records) {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - WORKOUT_RETENTION_DAYS);

        return records
            .filter(record =>
                record &&
                typeof record.finishedAt === "string" &&
                Number.isFinite(Date.parse(record.finishedAt)) &&
                new Date(record.finishedAt) >= cutoff
            )
            .sort((a, b) =>
                Date.parse(b.finishedAt) - Date.parse(a.finishedAt)
            )
            .slice(0, WORKOUT_MAX_RECORDS);
    }

    // Sprint 17.3C-3: Finish the selected workout programme.
    if (finishWorkoutButton) {
        finishWorkoutButton.addEventListener("click", () => {
            if (
                !workoutStartedAt ||
                !activeWorkoutDay ||
                !activeWorkoutSection
            ) {
                return;
            }

            const finishedAt = new Date();
            const history = getWorkoutHistory();

            if (history === null) {
                alert("Workout history could not be read. Nothing was recorded.");
                return;
            }

            // Actual calendar date of completion.
            const date = [
                finishedAt.getFullYear(),
                String(finishedAt.getMonth() + 1).padStart(2, "0"),
                String(finishedAt.getDate()).padStart(2, "0")
            ].join("-");

            // Preserve the identity of the programme performed.
            const workoutProgramme = activeWorkoutDay;
            const exercises = [];

            activeWorkoutSection
                .querySelectorAll(".exercise")
                .forEach(card => {
                    const inputs = {};

                    card.querySelectorAll("[data-k]").forEach(element => {
                        inputs[element.dataset.k] =
                            element.type === "checkbox"
                                ? element.checked
                                : element.value;
                    });

                    const completion = card.querySelector(
                        'input[type="checkbox"][data-k$="_done"]'
                    );

                    const exerciseId = completion?.dataset.k
                        ?.replace(
                            new RegExp(`^${workoutProgramme}_`),
                            ""
                        )
                        .replace(/_done$/, "");

                    if (exerciseId) {
                        exercises.push({
                            id: exerciseId,
                            completed: completion.checked,
                            inputs
                        });
                    }
                });

            const record = {
                id: `${date}_${workoutProgramme}`,
                date,
                workout: workoutProgramme,
                startedAt: workoutStartedAt.toISOString(),
                finishedAt: finishedAt.toISOString(),
                durationSeconds: Math.max(
                    0,
                    Math.round(
                        (finishedAt.getTime() -
                            workoutStartedAt.getTime()) / 1000
                    )
                ),
                exercises
            };

            const updatedHistory = history.filter(
                existing => existing.id !== record.id
            );

            updatedHistory.push(record);

            const savedHistory =
                limitWorkoutHistory(updatedHistory);

            try {
                localStorage.setItem(
                    WORKOUT_HISTORY_KEY,
                    JSON.stringify(savedHistory)
                );
            } catch (error) {
                console.error("Workout history save failed", error);
                alert("Workout could not be recorded.");
                return;
            }

            // Local recording succeeded.
            // End the active session and unlock navigation.
            workoutStartedAt = null;
            activeWorkoutDay = null;
            activeWorkoutSection = null;
            workoutNavigationLocked = false;

            finishWorkoutButton.disabled = true;
            finishWorkoutButton.hidden = true;

            // Keep the completed programme selected.
            selectWorkoutDay(workoutProgramme, true);
            updateStartAvailability();

            // Historical records remain separate from
            // fresh workout inputs and exercise states.
            if (typeof window.saveREADYHistory === "function") {
                window.saveREADYHistory({
                    version: "1.0",
                    workouts: savedHistory
                })
                    .then(() => {
                        alert("Workout recorded and saved to OneDrive.");
                    })
                    .catch(error => {
                        console.error(
                            "Workout history cloud save failed",
                            error
                        );
                        alert(
                            "Workout recorded locally, but OneDrive save failed."
                        );
                    });
            } else {
                alert(
                    "Workout recorded locally. OneDrive is unavailable."
                );
            }
        });
    }

    // ============================================
    // SPRINT 19.2C-3A
    // LOCKER TODAY CHECK-IN EXPANSION
    // ============================================
    const lockerCheckinButton =
        document.getElementById("lockerCheckinButton");

    const lockerCheckinForm =
        document.getElementById("lockerCheckinForm");

    if (lockerCheckinButton && lockerCheckinForm) {
        lockerCheckinButton.addEventListener("click", () => {
            const isOpening = lockerCheckinForm.hidden;

            lockerCheckinForm.hidden = !isOpening;

            lockerCheckinButton.setAttribute(
                "aria-expanded",
                String(isOpening)
            );
        });
    }

    // ============================================
    // SPRINT 14.3B
    // CHECK-IN 2.0 QUESTIONNAIRE INTERACTION
    // ============================================

    // ============================================
    // SPRINT 19.2C-3B
    // LOCKER CHECK-IN QUESTIONNAIRE
    // ============================================

    const lockerCheckinFields = [
        {
            id: "sleep",
            label: "Sleep quality",
            low: "Poor",
            high: "Excellent",
            container: "lockerCheckinRecovery"
        },
        {
            id: "energy",
            label: "Energy",
            low: "Very low",
            high: "Very high",
            container: "lockerCheckinRecovery"
        },
        {
            id: "capability",
            label: "How capable do you feel of training today?",
            low: "Not capable",
            high: "Fully capable",
            container: "lockerCheckinCapability"
        },
        {
            id: "mood",
            label: "Mood",
            low: "Very low",
            high: "Very positive",
            container: "lockerCheckinMental"
        },
        {
            id: "confidence",
            label: "Confidence",
            low: "Very low",
            high: "Very high",
            container: "lockerCheckinMental"
        },
        {
            id: "commitment",
            label: "Commitment",
            low: "Very low",
            high: "Very high",
            container: "lockerCheckinMental"
        }
    ];

    const lockerCheckinTouched = new Set();
    const lockerCheckinSelectedRegions = new Map();

    const lockerCheckinReviewOutput =
        document.getElementById("lockerCheckinReviewOutput");

    function invalidateLockerCheckinReview() {
        if (lockerCheckinReviewOutput) {
            lockerCheckinReviewOutput.hidden = true;
        }
    }

    // ============================================
    // SLIDER GENERATION
    // ============================================

    lockerCheckinFields.forEach(field => {
        const container =
            document.getElementById(field.container);

        if (!container) {
            return;
        }

        const question = document.createElement("div");
        question.className = "locker-checkin-question";

        const heading = document.createElement("div");
        heading.className = "locker-checkin-question-heading";

        const label = document.createElement("label");
        label.htmlFor = `locker-ci-${field.id}`;
        label.textContent = field.label;

        const output = document.createElement("output");
        output.id = `locker-ci-${field.id}-value`;
        output.textContent = "Not answered";

        heading.append(label, output);

        const slider = document.createElement("input");
        slider.type = "range";
        slider.id = `locker-ci-${field.id}`;
        slider.min = "0";
        slider.max = "10";
        slider.step = "1";
        slider.value = "0";

        const endpoints = document.createElement("div");
        endpoints.className = "locker-checkin-endpoints";

        const low = document.createElement("span");
        low.textContent = field.low;

        const high = document.createElement("span");
        high.textContent = field.high;

        endpoints.append(low, high);

        question.append(heading, slider, endpoints);
        container.appendChild(question);

        slider.addEventListener("input", () => {
            lockerCheckinTouched.add(field.id);

            output.textContent = `${slider.value} / 10`;

            invalidateLockerCheckinReview();
        });
    });

    // ============================================
    // SORENESS AND BODY REGIONS
    // ============================================

    const lockerCheckinRegions = [
        ["Neck", false],
        ["Shoulder", true],
        ["Upper arm", true],
        ["Elbow", true],
        ["Forearm / wrist", true],
        ["Back", false],
        ["Core / abdomen", false],
        ["Hip / groin", true],
        ["Thigh", true],
        ["Knee", true],
        ["Lower leg", true],
        ["Ankle / foot", true],
        ["Other", false]
    ];

    const lockerCheckinSoreness =
        document.getElementById("lockerCheckinSoreness");

    const lockerCheckinRegionsPanel =
        document.getElementById("lockerCheckinRegions");

    const lockerCheckinRegionGrid =
        document.getElementById("lockerCheckinRegionGrid");

    let lockerCheckinSorenessAnswer = null;

    if (lockerCheckinRegionGrid) {
        lockerCheckinRegions.forEach(([name, paired]) => {
            const tile = document.createElement("div");
            tile.className = "locker-checkin-region-tile";

            const regionButton = document.createElement("button");
            regionButton.type = "button";
            regionButton.className = "locker-checkin-region-button";
            regionButton.textContent = name;
            regionButton.setAttribute("aria-pressed", "false");

            const sides = document.createElement("div");
            sides.className = "locker-checkin-region-sides";
            sides.hidden = true;

            if (paired) {
                ["L", "R"].forEach(side => {
                    const sideButton =
                        document.createElement("button");

                    sideButton.type = "button";
                    sideButton.textContent = side;

                    sideButton.setAttribute(
                        "aria-label",
                        `${name} ${side === "L" ? "Left" : "Right"}`
                    );

                    sideButton.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                    sideButton.addEventListener("click", () => {
                        const selected =
                            sideButton.getAttribute("aria-pressed")
                            !== "true";

                        sideButton.setAttribute(
                            "aria-pressed",
                            String(selected)
                        );

                        const selectedSides =
                            lockerCheckinSelectedRegions.get(name);

                        if (!(selectedSides instanceof Set)) {
                            return;
                        }

                        if (selected) {
                            selectedSides.add(side);
                        } else {
                            selectedSides.delete(side);
                        }

                        invalidateLockerCheckinReview();
                    });

                    sides.appendChild(sideButton);
                });
            }

            regionButton.addEventListener("click", () => {
                const selected =
                    regionButton.getAttribute("aria-pressed")
                    !== "true";

                regionButton.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

                tile.classList.toggle("is-selected", selected);

                sides.hidden = !selected || !paired;

                if (selected) {
                    lockerCheckinSelectedRegions.set(
                        name,
                        paired ? new Set() : null
                    );
                } else {
                    lockerCheckinSelectedRegions.delete(name);
                }

                sides.querySelectorAll("button").forEach(button => {
                    button.setAttribute("aria-pressed", "false");
                });

                invalidateLockerCheckinReview();
            });

            tile.append(regionButton, sides);
            lockerCheckinRegionGrid.appendChild(tile);
        });
    }

    if (lockerCheckinSoreness && lockerCheckinRegionsPanel) {
        lockerCheckinSoreness
            .querySelectorAll("button")
            .forEach(button => {
                button.addEventListener("click", () => {
                    lockerCheckinSorenessAnswer =
                        button.dataset.answer;

                    lockerCheckinSoreness
                        .querySelectorAll("button")
                        .forEach(otherButton => {
                            otherButton.setAttribute(
                                "aria-pressed",
                                String(otherButton === button)
                            );
                        });

                    lockerCheckinRegionsPanel.hidden =
                        lockerCheckinSorenessAnswer !== "yes";

                    invalidateLockerCheckinReview();
                });
            });
    }

    // ============================================
    // INPUT REVIEW
    // ============================================

    const lockerCheckinReviewButton =
        document.getElementById("lockerCheckinReviewButton");

    if (lockerCheckinReviewButton) {
        lockerCheckinReviewButton.textContent =
            "REVIEW ANSWERS";

        lockerCheckinReviewButton.setAttribute(
            "aria-expanded",
            "false"
        );

        lockerCheckinReviewButton.setAttribute(
            "aria-controls",
            "lockerCheckinReviewOutput"
        );
    }

    if (lockerCheckinReviewButton && lockerCheckinReviewOutput) {
        lockerCheckinReviewButton.addEventListener("click", () => {
            // Collapse the existing summary when review is tapped again.
            if (!lockerCheckinReviewOutput.hidden) {
                lockerCheckinReviewOutput.hidden = true;
                lockerCheckinReviewButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
                return;
            }

            lockerCheckinReviewButton.setAttribute(
                "aria-expanded",
                "true"
            );

            const lines = [];

            const addField = id => {
                const field =
                    lockerCheckinFields.find(item => item.id === id);

                const slider =
                    document.getElementById(`locker-ci-${id}`);

                const value =
                    lockerCheckinTouched.has(id) && slider
                        ? `${slider.value}/10`
                        : "Not answered";

                lines.push(`${field.label}: ${value}`);
            };

            lines.push("RECOVERY");
            addField("sleep");
            addField("energy");

            lines.push("");
            lines.push("PHYSICAL CONDITION");

            lines.push(
                `Soreness: ${lockerCheckinSorenessAnswer === null
                    ? "Not answered"
                    : lockerCheckinSorenessAnswer === "yes"
                        ? "Yes"
                        : "No"
                }`
            );

            if (lockerCheckinSorenessAnswer === "yes") {
                const regions = [];

                lockerCheckinSelectedRegions.forEach((sides, name) => {
                    if (sides instanceof Set) {
                        const selectedSides = [...sides];

                        regions.push(
                            selectedSides.length
                                ? `${name} (${selectedSides.join("+")})`
                                : `${name} (side not selected)`
                        );
                    } else {
                        regions.push(name);
                    }
                });

                lines.push(
                    `Affected regions: ${regions.length
                        ? regions.join(", ")
                        : "None selected"
                    }`
                );
            }

            addField("capability");

            lines.push("");
            lines.push("MENTAL CONDITION");

            addField("mood");
            addField("confidence");
            addField("commitment");

            lockerCheckinReviewOutput.textContent =
                lines.join("\n");

            lockerCheckinReviewOutput.hidden = false;
        });
    }

    // ============================================
    // SPRINT 21.1B-2
    // READY 3.0 CHECK-IN HISTORY CAPTURE
    // ============================================

    const READY_CHECKIN_HISTORY_KEY =
        "readyCheckinHistory";

    const READY_CHECKIN_RETENTION_DAYS = 365;

    function retainREADYCheckins(records) {
        const cutoff = Date.now() -
            READY_CHECKIN_RETENTION_DAYS * 86400000;

        return records.filter(record => {
            if (
                !record ||
                typeof record.id !== "string" ||
                typeof record.recordedAt !== "string"
            ) {
                return false;
            }

            const timestamp = Date.parse(record.recordedAt);

            return Number.isFinite(timestamp) &&
                timestamp >= cutoff &&
                timestamp <= Date.now();
        }).sort(
            (a, b) =>
                Date.parse(b.recordedAt) -
                Date.parse(a.recordedAt)
        );
    }

    function readLocalREADYCheckins() {
        const stored = JSON.parse(
            localStorage.getItem(
                READY_CHECKIN_HISTORY_KEY
            ) || "[]"
        );

        if (!Array.isArray(stored)) {
            throw new Error(
                "Invalid local Check-In history."
            );
        }

        return retainREADYCheckins(stored);
    }

    // ============================================
    // SPRINT 21.1B-3
    // ATHLETE INTELLIGENCE CHECK-IN EVIDENCE
    // ============================================

    window.getREADYCheckinEvidence = function () {
        let history;

        try {
            history = readLocalREADYCheckins();
        } catch (error) {
            console.error(
                "Check-In evidence could not be read.",
                error
            );

            return {
                available: false,
                reason: "Check-In history unavailable",
                records: []
            };
        }

        const records = history
            .filter(record =>
                record &&
                typeof record.id === "string" &&
                record.responses &&
                typeof record.responses === "object" &&
                record.soreness &&
                typeof record.soreness === "object"
            )
            .map(record => structuredClone(record));

        return {
            available: true,
            reason: null,
            records
        };
    };

    // ============================================
    // SPRINT 21.1B-3
    // UNIFIED ATHLETE INTELLIGENCE 3.0 EVIDENCE
    // ============================================

    window.getREADYAthleteEvidence = function () {
        const sources = {
            training: window.getREADYWorkoutEvidence,
            practice: window.getREADYPracticeEvidence,
            checkin: window.getREADYCheckinEvidence
        };

        const evidence = {};

        for (const [name, reader] of Object.entries(sources)) {
            if (typeof reader !== "function") {
                evidence[name] = {
                    available: false,
                    reason: "Evidence source unavailable",
                    records: []
                };
                continue;
            }

            try {
                const result = reader();

                if (
                    !result ||
                    typeof result.available !== "boolean" ||
                    !Array.isArray(result.records)
                ) {
                    throw new Error(
                        "Invalid evidence source response"
                    );
                }

                evidence[name] = {
                    available: result.available,
                    reason: result.reason ?? null,
                    records: result.records
                };
            } catch (error) {
                console.error(
                    `READY 3.0 ${name} evidence failed:`,
                    error
                );

                evidence[name] = {
                    available: false,
                    reason: "Evidence source could not be read",
                    records: []
                };
            }
        }

        return {
            version: "3.0",
            sources: evidence,
            summary: {
                trainingRecords: evidence.training.records.length,
                practiceRecords: evidence.practice.records.length,
                checkinRecords: evidence.checkin.records.length,
                allSourcesAvailable: Object.values(evidence)
                    .every(source => source.available)
            }
        };
    };

    // ============================================
    // SPRINT 21.1C
    // ATHLETE INTELLIGENCE EVIDENCE INTEGRITY
    // ============================================

    window.inspectREADYEvidenceIntegrity = function () {
        const evidence = window.getREADYAthleteEvidence();
        const requiredFields = {
            training: ["id", "workout", "exercises"],
            practice: ["id", "activities"],
            checkin: ["id", "responses", "soreness"]
        };

        const results = {};

        for (const [name, fields] of Object.entries(requiredFields)) {
            const source = evidence.sources[name];
            const valid = [];
            const rejected = [];

            for (const record of source.records) {
                const complete = fields.every(field => {
                    const value = record[field];

                    if (typeof value === "string") {
                        return value.trim().length > 0;
                    }

                    if (Array.isArray(value)) {
                        return value.length > 0;
                    }

                    return value !== null &&
                        typeof value === "object" &&
                        !Array.isArray(value);
                });

                const timestampField =
                    name === "checkin" ? "recordedAt" : "finishedAt";

                const timestamp = Date.parse(
                    record[timestampField]
                );

                const timestampValid =
                    Number.isFinite(timestamp) &&
                    timestamp <= Date.now();

                if (complete && timestampValid) {
                    valid.push(record);
                } else {
                    rejected.push(record);
                }
            }

            results[name] = {
                available: source.available,
                accepted: valid.length,
                rejected: rejected.length,
                records: structuredClone(valid)
            };
        }

        return results;
    };

    // ============================================
    // SPRINT 21.1D
    // GRANULAR ATHLETE EVIDENCE VALIDATION
    // ============================================

    window.validateREADYGranularEvidence = function () {
        const evidence = window.inspectREADYEvidenceIntegrity();

        const results = {};

        const checkinFields = [
            "sleep",
            "energy",
            "capability",
            "mood",
            "confidence",
            "commitment"
        ];

        for (const [name, source] of Object.entries(evidence)) {
            const accepted = [];
            const rejected = [];

            for (const record of source.records) {
                let valid = false;

                if (name === "checkin") {
                    const responses = record.responses;
                    const soreness = record.soreness;

                    const measurementsValid =
                        checkinFields.every(field =>
                            typeof responses[field] === "number" &&
                            Number.isInteger(responses[field]) &&
                            responses[field] >= 0 &&
                            responses[field] <= 10
                        );

                    const sorenessValid =
                        typeof soreness.reported === "boolean" &&
                        Array.isArray(soreness.regions) &&
                        (
                            !soreness.reported ||
                            soreness.regions.length > 0
                        );

                    const regionsValid =
                        soreness.regions.every(region =>
                            region &&
                            typeof region.name === "string" &&
                            region.name.trim().length > 0 &&
                            Array.isArray(region.sides) &&
                            region.sides.every(side =>
                                side === "L" || side === "R"
                            )
                        );

                    valid =
                        measurementsValid &&
                        sorenessValid &&
                        regionsValid;
                }

                if (name === "training") {
                    valid = record.exercises.every(exercise =>
                        exercise &&
                        typeof exercise.id === "string" &&
                        exercise.id.trim().length > 0 &&
                        typeof exercise.completed === "boolean" &&
                        exercise.inputs &&
                        typeof exercise.inputs === "object" &&
                        !Array.isArray(exercise.inputs)
                    );
                }

                if (name === "practice") {
                    const activitiesValid =
                        record.activities.every(activity =>
                            activity &&
                            typeof activity.name === "string" &&
                            activity.name.trim().length > 0 &&
                            (
                                activity.state === "complete" ||
                                activity.state === "skipped"
                            )
                        );

                    const durationValid =
                        Number.isFinite(record.plannedMinutes) &&
                        record.plannedMinutes >= 5 &&
                        record.plannedMinutes <= 240;

                    valid = activitiesValid && durationValid;
                }

                if (valid) {
                    accepted.push(record);
                } else {
                    rejected.push(record);
                }
            }

            results[name] = {
                available: source.available,
                accepted: accepted.length,
                rejected:
                    source.rejected + rejected.length,
                records: structuredClone(accepted)
            };
        }

        return results;
    };

    // ============================================
    // SPRINT 21.1F
    // ATHLETE INTELLIGENCE EVIDENCE SUFFICIENCY
    // ============================================

    window.assessREADYEvidenceSufficiency = function () {
        const evidence = window.validateREADYGranularEvidence();

        const results = {};

        for (const [name, source] of Object.entries(evidence)) {
            const count = source.accepted;

            let status;
            let reason;

            if (!source.available) {
                status = "unavailable";
                reason = "Historical evidence could not be accessed.";
            } else if (count === 0) {
                status = "none";
                reason = "No usable historical observations.";
            } else if (count < 3) {
                status = "insufficient";
                reason = "Too few observations for comparison.";
            } else {
                status = "limited";
                reason = "Enough observations for preliminary comparison.";
            }

            results[name] = {
                status,
                reason,
                observations: count,
                sufficientForPreliminaryComparison:
                    status === "limited"
            };
        }

        return results;
    };

    // ============================================
    // SPRINT 21.1G
    // UNIFIED ATHLETE INTELLIGENCE AVAILABILITY
    // ============================================

    window.getREADYAthleteIntelligenceFoundation = function () {
        const validation =
            window.validateREADYGranularEvidence();

        const sufficiency =
            window.assessREADYEvidenceSufficiency();

        const sources = {};

        for (const name of [
            "training",
            "practice",
            "checkin"
        ]) {
            const validated = validation[name];
            const assessment = sufficiency[name];

            sources[name] = {
                available: validated.available,
                status: assessment.status,
                reason: assessment.reason,
                observations: assessment.observations,
                rejected: validated.rejected,
                sufficientForPreliminaryComparison:
                    assessment.sufficientForPreliminaryComparison,
                records: structuredClone(validated.records)
            };
        }

        return {
            version: "3.0",
            sources,
            summary: {
                allSourcesAvailable:
                    Object.values(sources)
                        .every(source => source.available),
                sourcesWithPreliminaryEvidence:
                    Object.values(sources)
                        .filter(source =>
                            source.sufficientForPreliminaryComparison
                        ).length
            }
        };
    };

    // ============================================
    // SPRINT 21.2A
    // CHECK-IN CONDITION TREND INTERPRETATION
    // ============================================

    window.interpretREADYCheckinTrends = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const checkin = foundation.sources.checkin;

        if (!checkin.sufficientForPreliminaryComparison) {
            return {
                available: false,
                status: checkin.status,
                reason: checkin.reason,
                observations: checkin.observations,
                trends: {}
            };
        }

        const records = [...checkin.records].sort(
            (a, b) =>
                Date.parse(a.recordedAt) -
                Date.parse(b.recordedAt)
        );

        const fields = [
            "sleep",
            "energy",
            "capability",
            "mood",
            "confidence",
            "commitment"
        ];

        const trends = {};

        for (const field of fields) {
            const first = records[0].responses[field];
            const last =
                records[records.length - 1].responses[field];

            const change = last - first;

            trends[field] = {
                first,
                last,
                change,
                direction:
                    change > 0
                        ? "increasing"
                        : change < 0
                            ? "decreasing"
                            : "unchanged"
            };
        }

        return {
            available: true,
            status: "preliminary",
            reason:
                "Descriptive changes in self-reported condition only.",
            observations: records.length,
            trends
        };
    };

    // ============================================
    // SPRINT 21.2B
    // UNIFIED ATHLETE INTELLIGENCE INTERPRETATION
    // ============================================

    window.interpretREADYAthleteDevelopment = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const condition =
            window.interpretREADYCheckinTrends();

        const training = foundation.sources.training;
        const practice = foundation.sources.practice;

        const countCompletedExercises = records =>
            records.reduce(
                (total, record) =>
                    total + record.exercises.filter(
                        exercise => exercise.completed
                    ).length,
                0
            );

        const countCompletedActivities = records =>
            records.reduce(
                (total, record) =>
                    total + record.activities.filter(
                        activity => activity.state === "complete"
                    ).length,
                0
            );

        const trainingSummary = {
            status: training.status,
            observations: training.observations,
            completedExercises:
                countCompletedExercises(training.records),
            interpretation:
                training.sufficientForPreliminaryComparison
                    ? "Recorded training participation is available for review."
                    : "Insufficient training evidence for comparison."
        };

        const practiceSummary = {
            status: practice.status,
            observations: practice.observations,
            completedActivities:
                countCompletedActivities(practice.records),
            interpretation:
                practice.sufficientForPreliminaryComparison
                    ? "Recorded practice participation is available for review."
                    : "Insufficient practice evidence for comparison."
        };

        return {
            version: "3.0",
            training: trainingSummary,
            practice: practiceSummary,
            condition: {
                status: condition.status,
                observations: condition.observations,
                trends: condition.trends,
                interpretation: condition.reason
            },
            development: {
                status: "not-established",
                reason:
                    "Participation and self-reported condition do not independently establish athletic improvement."
            }
        };
    };

    // ============================================
    // SPRINT 21.2C
    // COMPARATIVE TRAINING PERFORMANCE
    // ============================================

    window.compareREADYTrainingPerformance = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const training = foundation.sources.training;

        const records = [...training.records].sort(
            (a, b) =>
                Date.parse(a.finishedAt) -
                Date.parse(b.finishedAt)
        );

        const observations = new Map();

        for (const record of records) {
            for (const exercise of record.exercises) {
                if (!exercise.completed) {
                    continue;
                }

                for (const [key, raw] of Object.entries(
                    exercise.inputs
                )) {
                    // Compare recorded set measurements only.
                    // Exclude difficulty, notes and state fields.
                    if (!/_\d+$/.test(key)) {
                        continue;
                    }

                    if (
                        typeof raw !== "string" &&
                        typeof raw !== "number"
                    ) {
                        continue;
                    }

                    const text = String(raw).trim();

                    if (
                        !text ||
                        !/^\d+(\.\d+)?$/.test(text)
                    ) {
                        continue;
                    }

                    const value = Number(text);

                    if (!Number.isFinite(value)) {
                        continue;
                    }

                    const identity = [
                        record.workout,
                        exercise.id,
                        key
                    ].join("|");

                    if (!observations.has(identity)) {
                        observations.set(identity, []);
                    }

                    observations.get(identity).push({
                        recordedAt: record.finishedAt,
                        value
                    });
                }
            }
        }

        const comparisons = [];

        for (const [identity, entries] of observations) {
            if (entries.length < 2) {
                continue;
            }

            const [workout, exerciseId, measurement] =
                identity.split("|");

            const first = entries[0];
            const latest = entries[entries.length - 1];

            const change = latest.value - first.value;

            comparisons.push({
                workout,
                exerciseId,
                measurement,
                observations: entries.length,
                first: first.value,
                latest: latest.value,
                change,
                direction:
                    change > 0
                        ? "increasing"
                        : change < 0
                            ? "decreasing"
                            : "unchanged",
                interpretation:
                    "Recorded measurement change only.",
                measurementEligibility: {
                    numericValueVerified: true,
                    exerciseIdentityVerified: true,
                    measurementUnitVerified: false,
                    actualPerformanceVerified: false,
                    comparableConditionsVerified: false,
                    eligibleForDevelopmentConclusion: false
                }
            });
        }

        return {
            available: training.available,
            status: comparisons.length > 0
                ? "preliminary"
                : "insufficient",
            comparisons,
            developmentEstablished: false,
            reason:
                "Comparable recorded measurements do not independently establish athletic development."
        };
    };

    // ============================================
    // SPRINT 21.3A
    // TIMED EXERCISE MEASUREMENT SEMANTICS
    // ============================================

    const readyTimedMeasurementSemantics = {
        sprint10: {
            category: "speed",
            preferredDirection: "decreasing"
        },
        sprint20: {
            category: "speed",
            preferredDirection: "decreasing"
        },
        sprint30: {
            category: "speed",
            preferredDirection: "decreasing"
        },
        shuttle_5105: {
            category: "speed",
            preferredDirection: "decreasing"
        },
        side_plank: {
            category: "endurance",
            preferredDirection: "increasing"
        },
        anti_rotation: {
            category: "endurance",
            preferredDirection: "increasing"
        }
    };

    // ============================================
    // SPRINT 21.2D
    // PERFORMANCE COMPARISON INTERPRETATION
    // ============================================

    window.interpretREADYTrainingPerformance = function () {
        const comparison =
            window.compareREADYTrainingPerformance();

        const results = comparison.comparisons.map(item => {
            let description;

            if (item.direction === "increasing") {
                description =
                    "The recorded measurement increased.";
            } else if (item.direction === "decreasing") {
                description =
                    "The recorded measurement decreased.";
            } else {
                description =
                    "The recorded measurement was unchanged.";
            }

            return {
                workout: item.workout,
                exerciseId: item.exerciseId,
                measurement: item.measurement,
                observations: item.observations,
                first: item.first,
                latest: item.latest,
                change: item.change,
                direction: item.direction,
                description,
                measurementSemantics: (() => {
                    const semantics =
                        readyTimedMeasurementSemantics[item.exerciseId];

                    if (!semantics) {
                        return {
                            category: "unclassified",
                            preferredDirection: null,
                            performanceInterpretation: "not-established"
                        };
                    }

                    return {
                        category: semantics.category,
                        preferredDirection:
                            semantics.preferredDirection,
                        measurementType: "time",
                        actualDurationVerified: false,
                        unitsVerified: false,
                        conditionsComparable: false,
                        eligibleForDirectionalInterpretation: false,
                        performanceInterpretation:
                            "not-established",
                        reason:
                            "The exercise's preferred direction is known, " +
                            "but recorded duration, units and comparable " +
                            "conditions have not been established."
                    };
                })(),
                athleticImprovementEstablished: false
            };
        });

        return {
            available: comparison.available,
            status: comparison.status,
            comparisons: results,
            interpretation: results.length > 0
                ? "Comparable numerical changes identified. Athletic improvement is not established."
                : "Insufficient comparable measurements for interpretation.",
            developmentEstablished: false
        };
    };

    // ============================================
    // SPRINT 21.2E
    // PRACTICE PARTICIPATION COMPARISON
    // ============================================

    window.interpretREADYPracticeParticipation = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const practice = foundation.sources.practice;

        const records = [...practice.records].sort(
            (a, b) =>
                Date.parse(a.finishedAt) -
                Date.parse(b.finishedAt)
        );

        const activityHistory = new Map();

        for (const record of records) {
            for (const activity of record.activities) {
                if (!activityHistory.has(activity.name)) {
                    activityHistory.set(activity.name, []);
                }

                activityHistory.get(activity.name).push({
                    recordedAt: record.finishedAt,
                    completed: activity.state === "complete"
                });
            }
        }

        const activities = [];

        for (const [name, observations] of activityHistory) {
            const completed = observations.filter(
                item => item.completed
            ).length;

            activities.push({
                name,
                observations: observations.length,
                completed,
                skipped: observations.length - completed,
                interpretation:
                    "Recorded activity participation only."
            });
        }

        return {
            available: practice.available,
            status: practice.status,
            sessions: records.length,
            activities,
            athleticImprovementEstablished: false,
            reason:
                "Practice participation does not independently establish skill development."
        };
    };

    // ============================================
    // SPRINT 21.2F
    // UNIFIED ATHLETE INTELLIGENCE INTERPRETATION
    // ============================================

    window.getREADYUnifiedIntelligence = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const training =
            window.interpretREADYTrainingPerformance();

        const practice =
            window.interpretREADYPracticeParticipation();

        const checkin =
            window.interpretREADYCheckinTrends();

        return {
            version: "3.0",
            evidence: {
                training: foundation.sources.training.status,
                practice: foundation.sources.practice.status,
                checkin: foundation.sources.checkin.status
            },
            training: {
                status: training.status,
                comparisons: training.comparisons,
                interpretation: training.interpretation
            },
            practice: {
                status: practice.status,
                sessions: practice.sessions,
                activities: practice.activities,
                interpretation: practice.reason
            },
            condition: {
                status: checkin.status,
                observations: checkin.observations,
                trends: checkin.trends,
                interpretation: checkin.reason
            },
            development: {
                status: "not-established",
                reason:
                    "Available observations describe recorded activity and condition. They do not independently establish athletic improvement or regression."
            }
        };
    };

    // ============================================
    // SPRINT 21.2G
    // ATHLETE INTELLIGENCE INTERPRETATION POLICY
    // ============================================

    window.getREADYDevelopmentAssessment = function () {
        const intelligence =
            window.getREADYUnifiedIntelligence();

        const trainingComparisons =
            intelligence.training.comparisons;

        const training = {
            status: intelligence.training.status,
            comparisons: trainingComparisons.map(item => ({
                exerciseId: item.exerciseId,
                measurement: item.measurement,
                observations: item.observations,
                direction: item.direction,
                change: item.change,
                classification: "recorded-change",
                performanceMeaningEstablished: false
            })),
            conclusion:
                "Recorded exercise measurements can be compared, " +
                "but their direction alone does not establish improvement."
        };

        const practiceActivities =
            intelligence.practice.activities;

        const practice = {
            status: intelligence.practice.status,
            sessions: intelligence.practice.sessions,
            activities: practiceActivities.map(item => ({
                name: item.name,
                observations: item.observations,
                completed: item.completed,
                skipped: item.skipped,
                classification: "participation"
            })),
            conclusion:
                "Practice records describe participation and consistency, " +
                "not demonstrated skill improvement."
        };

        const condition = {
            status: intelligence.condition.status,
            observations: intelligence.condition.observations,
            measurements: intelligence.condition.trends,
            classification: "self-reported-condition",
            conclusion:
                "Check-In changes describe reported condition, " +
                "not demonstrated athletic development."
        };

        return {
            version: "3.0",
            training,
            practice,
            condition,
            development: {
                status: "not-established",
                improvementEstablished: false,
                regressionEstablished: false,
                reason:
                    "Available evidence does not yet support a " +
                    "defensible overall athletic-development conclusion."
            }
        };
    };

    // ============================================
    // SPRINT 21.2H
    // ESSENTIAL ATHLETE INTELLIGENCE 3.0
    // ============================================

    window.getREADYEssentialIntelligence = function () {
        const foundation =
            window.getREADYAthleteIntelligenceFoundation();

        const WINDOW_DAYS = 30;
        const MIN_ACTIVE_DAYS = 3;

        const now = Date.now();
        const cutoff =
            now - WINDOW_DAYS * 86400000;

        function assessParticipation(source, label, isActive) {
            if (!source.available) {
                return {
                    status: "unavailable",
                    activeDays: 0,
                    observations: 0,
                    message:
                        `${label} history is currently unavailable.`,
                    explanation:
                        "No conclusion can be drawn while historical evidence is unavailable."
                };
            }

            const recentRecords = source.records.filter(record => {
                const timestamp = Date.parse(record.finishedAt);

                return Number.isFinite(timestamp) &&
                    timestamp >= cutoff &&
                    timestamp <= now;
            });

            const activeRecords =
                recentRecords.filter(isActive);

            const activeDates = new Set(
                activeRecords.map(record => {
                    const date = new Date(record.finishedAt);

                    return [
                        date.getFullYear(),
                        String(date.getMonth() + 1).padStart(2, "0"),
                        String(date.getDate()).padStart(2, "0")
                    ].join("-");
                })
            );

            const activeDays = activeDates.size;

            let status;
            let message;

            if (activeDays >= MIN_ACTIVE_DAYS) {
                status = "repeated-participation";
                message =
                    `You've recorded ${label.toLowerCase()} activity ` +
                    `on ${activeDays} separate days recently.`;
            } else if (activeDays > 0) {
                status = "limited-evidence";
                message =
                    `You've recorded some ${label.toLowerCase()} activity, ` +
                    "but there isn't enough recent history to establish a pattern.";
            } else {
                status = "no-recorded-activity";
                message =
                    `No completed ${label.toLowerCase()} activity ` +
                    "was found in the recent history.";
            }

            return {
                status,
                activeDays,
                observations: activeRecords.length,
                message,
                explanation:
                    `Based on validated records from the last ${WINDOW_DAYS} days. ` +
                    "Participation does not independently establish athletic improvement."
            };
        }

        const training = assessParticipation(
            foundation.sources.training,
            "Training",
            record =>
                record.exercises.some(exercise =>
                    exercise.completed === true
                )
        );

        const practice = assessParticipation(
            foundation.sources.practice,
            "Practice",
            record =>
                record.activities.some(activity =>
                    activity.state === "complete"
                )
        );

        const observations = [
            {
                source: "training",
                ...training
            },
            {
                source: "practice",
                ...practice
            }
        ];

        const unavailable =
            observations.some(item =>
                item.status === "unavailable"
            );

        const limited =
            observations.some(item =>
                item.status === "limited-evidence"
            );

        return {
            version: "3.0",
            observationWindowDays: WINDOW_DAYS,
            training,
            practice,
            observations,
            development: {
                status: "not-established",
                improvementEstablished: false,
                regressionEstablished: false,
                explanation:
                    "Recorded participation supports observations about activity, " +
                    "but does not independently establish athletic improvement or regression."
            },
            evidenceSummary: {
                allSourcesAvailable:
                    foundation.summary.allSourcesAvailable,
                participationEvidenceUnavailable: unavailable,
                limitedParticipationEvidence: limited
            }
        };
    };

    function mergeREADYCheckins(local, cloud) {
        const recordsByDay = new Map();

        for (const record of [...cloud, ...local]) {
            if (
                !record ||
                typeof record.id !== "string" ||
                typeof record.recordedAt !== "string"
            ) {
                continue;
            }

            const timestamp = Date.parse(record.recordedAt);

            if (!Number.isFinite(timestamp)) {
                continue;
            }

            const date = new Date(timestamp);

            // Existing daily IDs preserve the recorded
            // local calendar date. Older timestamp IDs
            // are interpreted using the current local timezone.
            const day = /^\d{4}-\d{2}-\d{2}$/.test(record.id)
                ? record.id
                : [
                    date.getFullYear(),
                    String(date.getMonth() + 1).padStart(2, "0"),
                    String(date.getDate()).padStart(2, "0")
                ].join("-");

            const previous = recordsByDay.get(day);

            if (
                !previous ||
                timestamp > Date.parse(previous.recordedAt)
            ) {
                recordsByDay.set(day, {
                    ...record,
                    id: day
                });
            }
        }

        return retainREADYCheckins(
            [...recordsByDay.values()]
        );
    }

    let readyCheckinSyncPromise = Promise.resolve();

    function synchroniseREADYCheckins() {
        const operation = readyCheckinSyncPromise
            .catch(() => { })
            .then(async () => {
                const local = readLocalREADYCheckins();

                if (
                    typeof window.loadREADYCheckinHistory !==
                    "function" ||
                    typeof window.saveREADYCheckinHistory !==
                    "function"
                ) {
                    throw new Error(
                        "Check-In cloud storage unavailable."
                    );
                }

                const cloud =
                    await window.loadREADYCheckinHistory();

                const merged = mergeREADYCheckins(
                    local,
                    cloud
                );

                await window.saveREADYCheckinHistory(
                    merged
                );

                localStorage.setItem(
                    READY_CHECKIN_HISTORY_KEY,
                    JSON.stringify(merged)
                );

                return merged;
            });

        readyCheckinSyncPromise = operation;

        return operation;
    }

    window.synchroniseREADYCheckins =
        synchroniseREADYCheckins;

    // ============================================
    // SPRINT 21.1B-2
    // CHECK-IN HISTORY INITIALISATION SIGNAL
    // ============================================

    document.dispatchEvent(
        new Event("readyCheckinSyncReady")
    );

    // Explicit historical recording action.
    if (
        lockerCheckinReviewButton &&
        lockerCheckinReviewOutput
    ) {
        const saveCheckinButton =
            document.createElement("button");

        saveCheckinButton.type = "button";
        saveCheckinButton.id = "lockerCheckinSaveButton";
        saveCheckinButton.className =
            "locker-checkin-review-button";

        saveCheckinButton.textContent =
            "SUBMIT ›";

        const saveMessage =
            document.createElement("p");

        saveMessage.id = "lockerCheckinSaveMessage";
        saveMessage.className =
            "locker-checkin-help";

        saveMessage.setAttribute(
            "aria-live",
            "polite"
        );

        lockerCheckinReviewOutput.insertAdjacentElement(
            "afterend",
            saveCheckinButton
        );

        saveCheckinButton.insertAdjacentElement(
            "afterend",
            saveMessage
        );

        saveCheckinButton.addEventListener(
            "click",
            async () => {
                const requiredFields = [
                    "sleep",
                    "energy",
                    "capability",
                    "mood",
                    "confidence",
                    "commitment"
                ];

                const unanswered = requiredFields.filter(
                    id => !lockerCheckinTouched.has(id)
                );

                if (
                    unanswered.length > 0 ||
                    lockerCheckinSorenessAnswer === null
                ) {
                    saveMessage.textContent =
                        "Complete all Check-In questions before saving.";
                    return;
                }

                if (
                    lockerCheckinSorenessAnswer === "yes" &&
                    lockerCheckinSelectedRegions.size === 0
                ) {
                    saveMessage.textContent =
                        "Select the affected body region.";
                    return;
                }

                const regions = [];

                if (lockerCheckinSorenessAnswer === "yes") {
                    let invalidRegion = false;

                    lockerCheckinSelectedRegions.forEach(
                        (sides, name) => {
                            if (
                                sides instanceof Set &&
                                sides.size === 0
                            ) {
                                invalidRegion = true;
                            }

                            regions.push({
                                name,
                                sides: sides instanceof Set
                                    ? [...sides]
                                    : []
                            });
                        }
                    );

                    if (invalidRegion) {
                        saveMessage.textContent =
                            "Select L and/or R for each paired region.";
                        return;
                    }
                }

                const responses = {};

                requiredFields.forEach(id => {
                    responses[id] = Number(
                        document.getElementById(
                            `locker-ci-${id}`
                        ).value
                    );
                });

                const now = new Date();
                const recordedAt = now.toISOString();

                // Identify the Check-In by the athlete's
                // local calendar date, not UTC date.
                const checkinDate = [
                    now.getFullYear(),
                    String(now.getMonth() + 1).padStart(2, "0"),
                    String(now.getDate()).padStart(2, "0")
                ].join("-");

                const record = {
                    id: checkinDate,
                    recordedAt,
                    responses,
                    soreness: {
                        reported:
                            lockerCheckinSorenessAnswer === "yes",
                        regions
                    }
                };

                saveCheckinButton.disabled = true;
                saveMessage.textContent =
                    "Saving Check-In...";

                try {
                    const existing =
                        readLocalREADYCheckins();

                    const updated = mergeREADYCheckins(
                        [record],
                        existing
                    );

                    localStorage.setItem(
                        READY_CHECKIN_HISTORY_KEY,
                        JSON.stringify(updated)
                    );

                    try {
                        await synchroniseREADYCheckins();

                        saveMessage.textContent =
                            "Check-In saved locally and to OneDrive.";
                    } catch (cloudError) {
                        console.error(
                            "Check-In cloud save failed:",
                            cloudError
                        );

                        saveMessage.textContent =
                            "Check-In saved locally. OneDrive synchronisation pending.";
                    }
                } catch (error) {
                    console.error(
                        "Check-In save failed:",
                        error
                    );

                    saveMessage.textContent =
                        "Check-In could not be saved.";
                } finally {
                    saveCheckinButton.disabled = false;
                }
            }
        );
    }

    const checkinV2Questionnaire =
        document.getElementById(
            "checkinV2Questionnaire"
        );

    if (
        checkinV2StartButton &&
        checkinV2Questionnaire
    ) {
        checkinV2StartButton.addEventListener(
            "click",
            () => {
                checkinV2Questionnaire.hidden = false;

                checkinV2Questionnaire.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        );
    }

    // ============================================
    // EXISTING DATA LOADING AND SAVING
    // ============================================
    await load();

    // Sprint 17.3A:
    // Restore all four exercise states after loading.
    document.querySelectorAll("#workouts > details").forEach(daySection => {
        const furthest = Number(
            daySection.dataset.furthestExercise ?? -1
        );

        daySection.querySelectorAll(".exercise").forEach(card => {
            const completedField = card.querySelector(
                ".exercise-completion-state"
            );
            const skippedField = card.querySelector(
                ".exercise-skipped-state"
            );
            const icon = card.querySelector(
                ".exercise-status-icon"
            );
            const completeButton = card.querySelector(
                ".exercise-complete-button"
            );
            const skipButton = card.querySelector(
                ".exercise-skip-button"
            );

            if (
                !completedField ||
                !skippedField ||
                !icon ||
                !completeButton ||
                !skipButton
            ) {
                return;
            }

            if (completedField.checked && skippedField.checked) {
                skippedField.checked = false;
            }

            const index = Number(card.dataset.exerciseIndex);

            const state = completedField.checked
                ? "complete"
                : skippedField.checked
                    ? "skipped"
                    : index < furthest
                        ? "outstanding"
                        : "pending";

            card.dataset.exerciseState = state;

            const symbols = {
                pending: "▶",
                complete: "✓",
                outstanding: "!",
                skipped: "»"
            };

            const titles = {
                pending: "Ready",
                complete: "Completed",
                outstanding: "To finish",
                skipped: "Skipped"
            };

            icon.textContent = symbols[state];
            icon.title = titles[state];

            completeButton.hidden = state === "complete";
            skipButton.hidden =
                state === "complete" ||
                state === "skipped";
        });
    });

    // Restore historical workouts separately from the active Workout tab.
    if (typeof window.loadREADYHistory === "function") {
        try {
            const cloudHistory = await window.loadREADYHistory();

            if (cloudHistory !== null) {
                if (
                    !cloudHistory ||
                    !Array.isArray(cloudHistory.workouts)
                ) {
                    throw new Error("Invalid historical archive");
                }

                const localHistory = getWorkoutHistory();

                if (localHistory === null) {
                    throw new Error("Invalid local workout history");
                }

                const recordsById = new Map();

                for (const record of [
                    ...cloudHistory.workouts,
                    ...localHistory
                ]) {
                    if (
                        !record ||
                        typeof record.id !== "string" ||
                        !Number.isFinite(Date.parse(record.finishedAt))
                    ) {
                        continue;
                    }

                    const previous = recordsById.get(record.id);

                    if (
                        !previous ||
                        Date.parse(record.finishedAt) >
                        Date.parse(previous.finishedAt)
                    ) {
                        recordsById.set(record.id, record);
                    }
                }

                const restoredHistory = limitWorkoutHistory(
                    [...recordsById.values()]
                );

                localStorage.setItem(
                    WORKOUT_HISTORY_KEY,
                    JSON.stringify(restoredHistory)
                );

                console.log(
                    "Workout history restored:",
                    restoredHistory.length,
                    "records"
                );
            }
        } catch (error) {
            console.error(
                "Workout history restoration failed; local history retained.",
                error
            );
        }
    }

    document
        .querySelectorAll("input, textarea")
        .forEach(element =>
            element.addEventListener("input", save)
        );
}


// ============================================
// LOCAL STORAGE - SAVE
// ============================================

function save() {

    document
        .querySelectorAll(
            "[data-k], #weight, #sleep, #energy, #shoulder, #forearm, #notes"
        )
        .forEach(element => {

            const key =
                element.dataset?.k || element.id;

            const value =
                element.type === "checkbox"
                    ? element.checked
                    : element.value;

            localStorage.setItem(key, value);

        });

    const saveStatus =
        document.getElementById(
            "saveStatus"
        );

    if (saveStatus) {

        saveStatus.innerText =
            "Saved";

    }

    clearTimeout(
        window.bpccSyncTimer
    );

    window.bpccSyncTimer =
        setTimeout(() => {

            const bpccDocument =
                buildBPCCDocument();

            if (
                window.saveBPCCDocument
            ) {

                window
                    .saveBPCCDocument(
                        bpccDocument
                    )
                    .then(() => {

                        console.log(
                            "BPCC.json saved to OneDrive"
                        );

                    })
                    .catch(error => {

                        console.error(
                            "OneDrive save failed",
                            error
                        );

                    });

            }

        }, 2000);

    update();
}


// ============================================
// LOCAL STORAGE - LOAD
// ============================================

window.load = async function load() {

    console.log(
        "LOAD FUNCTION STARTED"
    );

    let cloudDocument = null;

    console.log(
        "loadBPCCDocument type:",
        typeof window.loadBPCCDocument
    );

    if (
        typeof window.loadBPCCDocument ===
        "function"
    ) {

        console.log(
            "Attempting OneDrive load"
        );

        try {

            cloudDocument =
                await window.loadBPCCDocument();

            console.log(
                "OneDrive document received",
            );

        }
        catch (error) {

            console.error(
                "OneDrive load failed",
                error
            );

        }

    }

    if (
        cloudDocument &&
        cloudDocument.checkin
    ) {

        document.getElementById(
            "weight"
        ).value =
            cloudDocument.profile?.weight || "";

        document.getElementById(
            "sleep"
        ).value =
            cloudDocument.checkin.sleep || "";

        document.getElementById(
            "energy"
        ).value =
            cloudDocument.checkin.energy || "";

        document.getElementById(
            "shoulder"
        ).value =
            cloudDocument.checkin.shoulder || "";

        document.getElementById(
            "forearm"
        ).value =
            cloudDocument.checkin.forearm || "";

        document.getElementById(
            "notes"
        ).value =
            cloudDocument.checkin.notes || "";

    } else {

        // Restore profile and Check-In only.
        // Workout inputs and states start fresh.
        document
            .querySelectorAll(
                "#weight, #sleep, #energy, #shoulder, #forearm, #notes"
            )
            .forEach(element => {


                const key =
                    element.dataset?.k ||
                    element.id;

                const value =
                    localStorage.getItem(
                        key
                    );

                if (value !== null) {

                    if (
                        element.type ===
                        "checkbox"
                    ) {

                        element.checked =
                            value === "true";

                    } else {

                        element.value =
                            value;

                    }

                }

            });

    }

    update();

}


// ============================================
// TRAINING READINESS ENGINE
// ============================================

function evaluateTrainingState(context) {

    const result = {

        state: "RECOVERY DAY",

        colour: "yellow",

        action: "Complete Recovery Session",

        workoutType: context.workoutType,

        workflow: {
            tab: "checkin",
            target: null
        },

        rationale: [],

        restrictions: [],

        recommendations: []

    };


    if (context.workoutType === "lower") {

        result.state =
            "LOWER BODY READY";

        result.colour =
            "green";

        result.action =
            "Log Workout";

        result.rationale.push(
            "Monday lower body session scheduled"
        );

        result.workflow = {
            tab: "workouts",
            target: "monday"
        };

    }

    if (context.workoutType === "upper") {

        result.state =
            "UPPER BODY READY";

        result.colour =
            "green";

        result.action =
            "Log Workout";

        result.rationale.push(
            "Tuesday upper body session scheduled"
        );

        result.workflow = {
            tab: "workouts",
            target: "tuesday"
        };

        if (
            context.shoulder >= 7 ||
            context.forearm >= 7
        ) {

            result.state =
                "UPPER BODY NOT ADVISED";

            result.colour =
                "red";

            result.action =
                "Review Recovery Plan";

            result.rationale.push(
                "Shoulder or forearm discomfort exceeds threshold"
            );

            result.workflow = {
                tab: "checkin",
                target: null
            };

        }

    }

    if (context.workoutType === "speed") {

        result.state =
            "SPEED DEVELOPMENT";

        result.colour =
            "green";

        result.action =
            "Log Workout";

        result.rationale.push(
            "Saturday speed development session scheduled"
        );

        result.workflow = {
            tab: "workouts",
            target: "saturday"
        };

    }

    if (
        context.workoutType === "none" &&
        result.rationale.length === 0
    ) {

        result.rationale.push(
            "No scheduled workout today"
        );

    }

    return result;

}



// ============================================
// SPRINT 14.3A
// CONDITION ENGINE 2.0
// ============================================

// Condition describes current physical state.
// It is distinct from developmental Readiness.
//
// Inputs:
// Sleep: higher is healthier.
// Energy: higher is healthier.
// Shoulder: LEFT shoulder pain.
// Forearm: LEFT forearm pain.
//
// Each input contributes 25%.
// Pain safeguards operate independently.

function calculateCondition(input) {

    const fields = [
        "sleep",
        "energy",
        "shoulder",
        "forearm"
    ];

    const values = {};

    // Validate all four measurements.
    // Missing or invalid data must not become zero.

    for (const field of fields) {

        const raw = input?.[field];

        if (
            raw === null ||
            raw === undefined ||
            String(raw).trim() === ""
        ) {
            return {
                available: false,
                score: null,
                reason: "Incomplete Condition measurements"
            };
        }

        const value = Number(raw);

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value > 10
        ) {
            return {
                available: false,
                score: null,
                reason: "Invalid Condition measurement"
            };
        }

        values[field] = value;
    }

    const {
        sleep,
        energy,
        shoulder,
        forearm
    } = values;

    // Equal weighting across four measurements.

    const rawScore = Math.round(
        (
            sleep +
            energy +
            (10 - shoulder) +
            (10 - forearm)
        ) * 2.5
    );

    // Independent pain safeguards.
    // The most restrictive cap takes precedence.

    const highestPain = Math.max(
        shoulder,
        forearm
    );

    let cap = 100;

    if (highestPain >= 7) {
        cap = 55;
    } else if (highestPain >= 5) {
        cap = 75;
    }

    const score = Math.min(
        rawScore,
        cap
    );

    return {
        available: true,
        score,
        rawScore,
        cap,
        capped: score < rawScore,
        measurements: values,
        painConcern:
            highestPain >= 7
                ? "significant"
                : highestPain >= 5
                    ? "elevated"
                    : highestPain >= 3
                        ? "mild"
                        : "minimal"
    };
}

// ============================================
// DASHBOARD CALCULATIONS
// ============================================
function update() {

    // ========================================
    // SPRINT 14.3B
    // CONDITION ENGINE INPUT INTEGRATION
    // ========================================

    // Preserve original measurement values.
    // Missing values must not become genuine zeros.

    const conditionInput = {
        sleep: document.getElementById("sleep").value,
        energy: document.getElementById("energy").value,
        shoulder: document.getElementById("shoulder").value,
        forearm: document.getElementById("forearm").value
    };

    // Calculate current physical Condition.

    const condition = calculateCondition(
        conditionInput
    );

    // Retain the assessment for subsequent
    // interface integration and explainability.

    window.currentCondition = condition;

    // ========================================
    // SPRINT 14.3B
    // CHECK-IN 2.0 CONDITION DISPLAY
    // ========================================

    const conditionValue =
        document.getElementById(
            "checkinV2ConditionValue"
        );

    const conditionStatus =
        document.getElementById(
            "checkinV2ConditionStatus"
        );

    const conditionExplanation =
        document.getElementById(
            "checkinV2ConditionExplanation"
        );

    const conditionRing =
        document.getElementById(
            "checkinV2ConditionRing"
        );

    if (
        conditionValue &&
        conditionStatus &&
        conditionExplanation &&
        conditionRing
    ) {

        if (!condition.available) {

            conditionValue.textContent = "--";

            conditionStatus.textContent =
                "UNAVAILABLE";

            conditionExplanation.textContent =
                condition.reason;

            conditionRing.style.background =
                "#253854";

        } else {

            const score = condition.score;

            conditionValue.textContent =
                `${score}%`;

            let colour = "#dc4444";
            let qualifier = "POOR";

            if (score >= 80) {
                colour = "#26b86a";
                qualifier = "GREAT";
            } else if (score >= 60) {
                colour = "#b2cf36";
                qualifier = "GOOD";
            } else if (score >= 40) {
                colour = "#f39a28";
                qualifier = "FAIR";
            }

            conditionStatus.textContent =
                qualifier;

            conditionStatus.style.background =
                colour;

            // ========================================
            // SPRINT 14.3B
            // CONDITION EXPLAINABILITY
            // ========================================

            const measurements = condition.measurements;

            const positives = [];
            const limitations = [];

            // Sleep and energy contributions.
            if (measurements.sleep >= 7) {
                positives.push("sleep");
            } else if (measurements.sleep <= 4) {
                limitations.push("low sleep");
            }

            if (measurements.energy >= 7) {
                positives.push("energy");
            } else if (measurements.energy <= 4) {
                limitations.push("low energy");
            }

            // Left-side pain contributions.
            if (measurements.shoulder <= 2) {
                positives.push("minimal shoulder pain");
            } else if (measurements.shoulder >= 5) {
                limitations.push("shoulder pain");
            }

            if (measurements.forearm <= 2) {
                positives.push("minimal forearm pain");
            } else if (measurements.forearm >= 5) {
                limitations.push("forearm pain");
            }

            const explanationParts = [];

            if (positives.length > 0) {
                explanationParts.push(
                    `GOOD: ${positives.join(", ")}.`
                );
            }

            if (limitations.length > 0) {
                explanationParts.push(
                    `BAD: ${limitations.join(", ")}.`
                );
            }


            if (condition.capped) {
                explanationParts.push(
                    `Reported pain limits Condition to ${condition.cap}%.`
                );
            }

            if (
                positives.length === 0 &&
                limitations.length === 0
            ) {
                explanationParts.push(
                    "Measurements indicate mixed or moderate physical condition."
                );
            }

            explanationParts.push(
                "Provisional self-report estimate; not a medical assessment."
            );

            conditionExplanation.replaceChildren();

            explanationParts.forEach((part, index) => {
                if (index > 0) {
                    conditionExplanation.append(" ");
                }

                const match = part.match(/^(GOOD:|BAD:)(.*)$/);

                if (match) {
                    const label = document.createElement("strong");
                    label.textContent = match[1];

                    conditionExplanation.append(
                        label,
                        match[2]
                    );
                } else {
                    conditionExplanation.append(part);
                }
            });

            const degrees = score * 3.6;

            conditionRing.style.background =
                `conic-gradient(
                ${colour} 0deg,
                ${colour} ${degrees}deg,
                #253854 ${degrees}deg,
                #253854 360deg
            )`;
        }
    }

    // ========================================
    // SPRINT 14.3B
    // CHECK-IN 2.0 SUPPORTING METRICS
    // ========================================

    // These classifications are provisional
    // presentation rules, not medical assessments.

    function getMetricPresentation(raw, isPain) {

        if (
            raw === null ||
            raw === undefined ||
            String(raw).trim() === ""
        ) {
            return null;
        }

        const value = Number(raw);

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value > 10
        ) {
            return null;
        }

        // Convert pain to a health-oriented display.
        // Stored measurements remain unchanged.

        const healthValue = isPain
            ? 10 - value
            : value;

        let qualifier;
        let colour;

        if (healthValue <= 2) {
            qualifier = "POOR";
            colour = "#e23852";
        } else if (healthValue <= 4) {
            qualifier = "FAIR";
            colour = "#f39a28";
        } else if (healthValue <= 7) {
            qualifier = "GOOD";
            colour = "#b2cf36";
        } else {
            qualifier = "GREAT";
            colour = "#26b86a";
        }

        return {
            percentage: healthValue * 10,
            qualifier,
            colour
        };
    }

    function updateV2Metric(id, raw, isPain) {
        const fill = document.getElementById(
            `checkinV2${id}Fill`
        );

        const qualifier = document.getElementById(
            `checkinV2${id}Qualifier`
        );

        if (!fill || !qualifier) {
            return;
        }

        const track = fill.closest(
            ".checkin-v2-metric-track"
        );

        const metricRow = fill.closest(
            ".checkin-v2-metric"
        );

        const metricIcon = metricRow?.querySelector(
            ".checkin-v2-metric-icon"
        );

        if (!track) {
            return;
        }

        const presentation = getMetricPresentation(
            raw,
            isPain
        );

        // Remove legacy inline bar presentation.
        fill.style.removeProperty("width");
        fill.style.removeProperty("background");
        fill.style.removeProperty("background-size");
        fill.style.removeProperty("background-position");

        // Remove legacy qualifier positioning.
        qualifier.style.removeProperty("left");
        qualifier.style.removeProperty("right");
        qualifier.style.removeProperty("top");
        qualifier.style.removeProperty("transform");

        qualifier.classList.remove("is-on-fill");

        // Missing or invalid measurement.
        if (!presentation) {
            track.style.setProperty(
                "--metric-endpoint",
                "0%"
            );

            qualifier.textContent = "--";
            qualifier.style.color = "#ffffff";

            if (metricIcon) {
                metricIcon.style.color = "#8ea3c2";
            }

            return;
        }

        const {
            percentage,
            qualifier: state,
            colour
        } = presentation;

        // One coordinate controls both the D3 line
        // endpoint and the qualifier's right edge.
        const endpoint = `${percentage}%`;

        track.style.setProperty(
            "--metric-endpoint",
            endpoint
        );

        // Preserve the four-state health semantics
        // on the metric icon only.
        if (metricIcon) {
            metricIcon.style.color = colour;
        }

        // Qualifiers remain white.
        qualifier.textContent = state;
        qualifier.style.color = "#ffffff";

        // Calculate whether the qualifier fits to the
        // left of its corresponding line endpoint.
        const trackWidth = track.clientWidth;
        const qualifierWidth = qualifier.offsetWidth;

        if (trackWidth > 0 && qualifierWidth > 0) {
            const endpointPixels =
                trackWidth * percentage / 100;

            const clearance = 4;

            const requiresException =
                endpointPixels < qualifierWidth + clearance;

            if (requiresException) {
                // Short-line exception:
                // position the label entirely to the RIGHT
                // of the neutral origin marker.
                qualifier.style.left = `${clearance}px`;
                qualifier.style.right = "auto";
                qualifier.style.transform = "translateX(0)";
                qualifier.style.textAlign = "left";
            } else {
                // Normal geometry:
                // right text edge follows the actual endpoint.
                qualifier.style.left = `${endpointPixels}px`;
                qualifier.style.right = "auto";
                qualifier.style.transform = "translateX(-100%)";
                qualifier.style.textAlign = "right";
            }
        }

    }

    // Update the four supporting indicators.

    updateV2Metric(
        "Sleep",
        conditionInput.sleep,
        false
    );

    updateV2Metric(
        "Energy",
        conditionInput.energy,
        false
    );

    updateV2Metric(
        "Shoulder",
        conditionInput.shoulder,
        true
    );

    updateV2Metric(
        "Forearm",
        conditionInput.forearm,
        true
    );

    // ========================================
    // LEGACY DISPLAY COMPATIBILITY
    // TEMPORARY: NOT THE NEW CONDITION SCORE
    // ========================================

    const sleep = Number(conditionInput.sleep) || 0;
    const energy = Number(conditionInput.energy) || 0;
    const shoulder = Number(conditionInput.shoulder) || 0;
    const forearm = Number(conditionInput.forearm) || 0;
    const readiness = Math.min(
        100,
        Math.max(
            0,
            Math.round(
                (sleep + energy) * 5
                - shoulder * 3
                - forearm * 3
                + 30
            )
        )
    );

    // ============================================
    // SPRINT 11.1C
    // CHECK-IN LIVE TELEMETRY
    // ============================================

    const gaugeColours = {
        green: "#7fc97f",
        yellow: "#d4af37",
        orange: "#ff9e57",
        red: "#dc4444"
    };

    function getGaugeColour(value, isPain) {

        if (isPain) {

            if (value <= 3) {
                return gaugeColours.green;
            }

            if (value <= 5) {
                return gaugeColours.yellow;
            }

            if (value <= 7) {
                return gaugeColours.orange;
            }

            return gaugeColours.red;
        }

        if (value <= 3) {
            return gaugeColours.red;
        }

        if (value <= 5) {
            return gaugeColours.orange;
        }

        if (value <= 7) {
            return gaugeColours.yellow;
        }

        return gaugeColours.green;
    }

    function updateCheckinGauge(id, value, isPain) {

        const gaugeValue =
            document.getElementById(
                `${id}GaugeValue`
            );

        const gaugeDial =
            document.getElementById(
                `${id}GaugeDial`
            );

        const safeValue =
            Math.max(
                0,
                Math.min(10, Number(value) || 0)
            );

        if (gaugeValue) {
            gaugeValue.textContent =
                `${safeValue} / 10`;
        }

        if (gaugeDial) {

            const colour =
                getGaugeColour(
                    safeValue,
                    isPain
                );

            gaugeDial.style.setProperty(
                "--gauge-progress",
                `${safeValue * 10}%`
            );

            gaugeDial.style.setProperty(
                "--gauge-colour",
                colour
            );
        }
    }

    // ============================================
    // UPDATE ALL CHECK-IN GAUGES
    // ============================================

    updateCheckinGauge(
        "sleep",
        sleep,
        false
    );

    updateCheckinGauge(
        "energy",
        energy,
        false
    );

    updateCheckinGauge(
        "shoulder",
        shoulder,
        true
    );

    updateCheckinGauge(
        "forearm",
        forearm,
        true
    );

    // ============================================
    // SUPPORTING READINESS DISPLAY
    // ============================================

    const checkinHeroReadiness =
        document.getElementById(
            "checkinHeroReadiness"
        );

    if (checkinHeroReadiness) {
        checkinHeroReadiness.textContent =
            `${readiness}%`;
    }

    // ============================================
    // EXISTING DASHBOARD LOGIC CONTINUES
    // ============================================

    const dayOfWeek =
        new Date()
            .toLocaleDateString(
                "en-CA",
                { weekday: "long" }
            )
            .toLowerCase();

    const workoutTypes = {
        monday: "lower",
        tuesday: "upper",
        thursday: "recovery",
        saturday: "speed"
    };

    const trainingContext = {

        dayOfWeek,

        workoutType:
            workoutTypes[dayOfWeek] ??
            "none",

        readiness,

        shoulder,

        forearm

    };

    const trainingState =
        evaluateTrainingState(
            trainingContext
        );

    const heroStatus =
        document.querySelector(
            ".hero-status"
        );

    if (heroStatus) {

        heroStatus.innerText =
            trainingState.state;

        const heroRationale =
            document.getElementById(
                "heroRationale"
            );

        if (
            heroRationale &&
            trainingState.rationale.length > 0
        ) {

            heroRationale.innerText =
                trainingState.rationale[0];

        }

        heroStatus.classList.remove(
            "hero-status-green",
            "hero-status-yellow",
            "hero-status-red"
        );

        heroStatus.classList.add(
            `hero-status-${trainingState.colour}`
        );

    }

    window.trainingState =
        trainingState;

    window.executeTrainingWorkflow =
        function () {

            if (!window.trainingState) {
                return;
            }

            const workflow =
                window.trainingState.workflow;

            if (!workflow) {
                return;
            }

            showTab(
                workflow.tab
            );

            console.log(
                "Workflow Executed:",
                workflow
            );

        };

    const readinessElement =
        document.getElementById(
            "readiness"
        );

    if (readinessElement) {

        readinessElement.innerText =
            `${readiness}%`;

    }

    const readinessCard =
        document.getElementById(
            "readiness"
        );

    if (readinessCard) {

        readinessCard.classList.remove(
            "readiness-green",
            "readiness-yellow",
            "readiness-orange",
            "readiness-red"
        );

        if (readiness >= 80) {

            readinessCard.classList.add(
                "readiness-green"
            );

        } else if (readiness >= 60) {

            readinessCard.classList.add(
                "readiness-yellow"
            );

        } else if (readiness >= 40) {

            readinessCard.classList.add(
                "readiness-orange"
            );

        } else {

            readinessCard.classList.add(
                "readiness-red"
            );

        }

    }

    const readinessRing =
        document.getElementById(
            "readinessRingFill"
        );



    if (readinessRing) {

        const degrees =
            Math.round(
                readiness * 3.6
            );

        let ringColour =
            "#dc4444";

        let ringGradientEnd =
            "#ff6666";

        if (readiness >= 80) {

            ringColour =
                "#7fc97f";

            ringGradientEnd =
                "#98e398";

        } else if (
            readiness >= 60
        ) {

            ringColour =
                "#d4af37";

            ringGradientEnd =
                "#f0c94f";

        } else if (
            readiness >= 40
        ) {

            ringColour =
                "#ff9e57";

            ringGradientEnd =
                "#ffb770";

        }

        readinessRing.style.background =
            `conic-gradient(
        ${ringColour} 0deg,
        ${ringGradientEnd} ${degrees}deg,
        rgba(255,255,255,0.08) ${degrees}deg,
        rgba(255,255,255,0.08) 360deg
    )`;



    }

    const headerReadiness =
        document.getElementById(
            "headerReadiness"
        );

    const mobileHeaderReadiness =
        document.getElementById(
            "mobileHeaderReadiness"
        );

    if (headerReadiness) {

        headerReadiness.innerText =
            `${readiness}%`;

    }

    if (mobileHeaderReadiness) {

        mobileHeaderReadiness.innerText =
            `${readiness}%`;

    }

    const kpiWeight =
        document.getElementById(
            "kpiWeight"
        );

    if (kpiWeight) {

        kpiWeight.innerText =
            document.getElementById(
                "weight"
            ).value || "-";

    }

    const shoulderStatus =
        document.getElementById(
            "shoulderStatus"
        );

    const forearmStatus =
        document.getElementById(
            "forearmStatus"
        );

    if (shoulderStatus) {

        if (shoulder >= 7) {

            shoulderStatus.innerText =
                "HIGH RISK";

            shoulderStatus.style.color =
                "#dc4444";

        } else if (shoulder >= 4) {

            shoulderStatus.innerText =
                "CAUTION";

            shoulderStatus.style.color =
                "#d4af37";

        } else {

            shoulderStatus.innerText =
                "HEALTHY";

            shoulderStatus.style.color =
                "#7fc97f";

        }

    }

    if (forearmStatus) {

        if (forearm >= 7) {

            forearmStatus.innerText =
                "HIGH RISK";

            forearmStatus.style.color =
                "#dc4444";

        } else if (forearm >= 4) {

            forearmStatus.innerText =
                "CAUTION";

            forearmStatus.style.color =
                "#d4af37";

        } else {

            forearmStatus.innerText =
                "HEALTHY";

            forearmStatus.style.color =
                "#7fc97f";

        }

    }

    const totalExercises =
        document.querySelectorAll(
            '[type="checkbox"][data-k]'
        ).length;

    const completedExercises =
        [...document.querySelectorAll(
            '[type="checkbox"][data-k]'
        )].filter(box => box.checked).length;

    document.getElementById("compliance").innerText =
        totalExercises
            ? Math.round(
                completedExercises /
                totalExercises *
                100
            )
            : 0;

    const openingDay =
        new Date("2027-04-01");

    const daysRemaining =
        Math.ceil(
            (openingDay - new Date()) /
            86400000
        );

    const countdownElement =
        document.getElementById(
            "heroCountdown"
        );

    if (countdownElement) {

        countdownElement.innerText =
            `${daysRemaining} days`;

    }

}


// ============================================
// COACH REPORT
// ============================================

function generateReport() {

    document.getElementById("report").value = `
READY PERFORMANCE REPORT

Weight: ${weight.value}

Readiness: ${readiness.innerText}

Compliance: ${compliance.innerText}%

Shoulder: ${shoulder.value}/10

Forearm: ${forearm.value}/10

Notes:
${notes.value}
`.trim();

}

// ============================================
// EXPORT DATA
// ============================================

function exportData() {

    const data = {};

    for (let i = 0; i < localStorage.length; i++) {

        const key = localStorage.key(i);

        data[key] = localStorage.getItem(key);

    }

    const json =
        JSON.stringify(data, null, 2);

    const blob =
        new Blob(
            [json],
            { type: "application/json" }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "bpcc-export.json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}


// ============================================
// IMPORT DATA
// ============================================

function importData(event) {

    const file =
        event.target.files[0];

    if (!file) {
        return;
    }

    const reader =
        new FileReader();

    reader.onload = function (e) {

        const data =
            JSON.parse(e.target.result);

        localStorage.clear();

        Object.entries(data).forEach(
            ([key, value]) => {

                localStorage.setItem(
                    key,
                    value
                );

            }
        );

        load();

        alert(
            "Import successful."
        );
    };

    reader.readAsText(file);
}

// ============================================
// SLIDER VALUE DISPLAY
// ============================================

function updateSliderValues() {

    const sleep =
        document.getElementById("sleep");

    const energy =
        document.getElementById("energy");

    const shoulder =
        document.getElementById("shoulder");

    const forearm =
        document.getElementById("forearm");

    if (sleep) {
        document.getElementById(
            "sleepValue"
        ).innerText = sleep.value;
    }

    if (energy) {
        document.getElementById(
            "energyValue"
        ).innerText = energy.value;
    }

    if (shoulder) {
        document.getElementById(
            "shoulderValue"
        ).innerText = shoulder.value;
    }

    if (forearm) {
        document.getElementById(
            "forearmValue"
        ).innerText = forearm.value;
    }

    document
        .querySelectorAll(".rpe-slider")
        .forEach(slider => {

            const valueDisplay =
                slider
                    .closest(".exercise-rpe")
                    .querySelector(".rpe-value");

            if (valueDisplay) {
                valueDisplay.innerText =
                    slider.value;
            }

        });
}

// ============================================
// APP STARTUP
// ============================================

setTimeout(async () => {

    await build();

    updateSliderValues();

    document
        .querySelectorAll(".rpe-slider")
        .forEach(slider => {

            slider.addEventListener(
                "input",
                updateSliderValues
            );

        });

    ["sleep", "energy", "shoulder", "forearm"]
        .forEach(id => {

            const slider =
                document.getElementById(id);

            if (slider) {

                slider.addEventListener(
                    "input",
                    updateSliderValues
                );

            }

        });

}, 250);