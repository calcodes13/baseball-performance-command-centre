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
// TAB NAVIGATION
// ============================================

function showTab(id) {

    document
        .querySelectorAll(".tab")
        .forEach(tab => tab.classList.remove("active"));

    document
        .getElementById(id)
        .classList.add("active");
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

    Object.entries(ex).forEach(([day, exercises]) => {

        const daySection =
            document.createElement("details");

        daySection.innerHTML =
            `<summary>${day.toUpperCase()}</summary>`;

        exercises.forEach((exercise, index) => {

            const card =
                document.createElement("div");

            card.className = "exercise";

            let setInputs = "";

            for (let setNumber = 1; setNumber <= exercise.sets; setNumber++) {

                setInputs += `
        Set ${setNumber}
        <input
            data-k="${day}_${exercise.id}_${setNumber}"
        >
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
            Target Sets: ${exercise.sets}
        </div>

    </div>

    <div class="exercise-data">

        <div class="exercise-rpe">

    <label>
        RPE (1–10):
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

        <div class="exercise-sets">
            ${setInputs}
        </div>

        <div class="exercise-notes">

            <label>
                Notes
            </label>

            <textarea
                data-k="${day}_${exercise.id}_notes"
            ></textarea>

        </div>

        <div class="exercise-complete">

            <label>

                <input
                    type="checkbox"
                    data-k="${day}_${exercise.id}_done"
                >

                Complete

            </label>

        </div>

    </div>

</details>
`;

            daySection.appendChild(card);

        });

        workoutContainer.appendChild(daySection);

    });

    await load();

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

        document
            .querySelectorAll(
                "[data-k], #weight, #sleep, #energy, #shoulder, #forearm, #notes"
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
// DASHBOARD CALCULATIONS
// ============================================

function update() {

    const sleep =
        Number(document.getElementById("sleep").value) || 0;

    const energy =
        Number(document.getElementById("energy").value) || 0;

    const shoulder =
        Number(document.getElementById("shoulder").value) || 0;

    const forearm =
        Number(document.getElementById("forearm").value) || 0;

    const readiness =
        Math.max(
            0,
            Math.round(
                (sleep + energy) * 5
                - shoulder * 3
                - forearm * 3
                + 30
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
BASEBALL PERFORMANCE REPORT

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