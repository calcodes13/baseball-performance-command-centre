import './styles.css';
import './app.js';

import {
    signIn,
    signOut,
    getAccessToken
} from './auth.js';

// ==========================================
// SPRINT 21.1B-2
// CHECK-IN HISTORY RESTORATION COORDINATOR
// ==========================================

let checkinRestorationPending = false;

function restoreREADYCheckinHistory() {
    if (checkinRestorationPending) {
        return;
    }

    checkinRestorationPending = true;

    const restore = async () => {
        try {
            const records =
                await window.synchroniseREADYCheckins();

            console.log(
                "READY Check-In history restored from OneDrive.",
                {
                    records: records.length
                }
            );
        } catch (error) {
            console.error(
                "READY Check-In history restoration failed; local history retained.",
                error
            );
        } finally {
            checkinRestorationPending = false;
        }
    };

    if (
        typeof window.synchroniseREADYCheckins ===
        "function"
    ) {
        restore();
    } else {
        document.addEventListener(
            "readyCheckinSyncReady",
            restore,
            { once: true }
        );
    }
}

document.addEventListener(
    'DOMContentLoaded',
    () => {
        import('./auth.js').then(({ msalInstance }) => {

            const accounts =
                msalInstance.getAllAccounts();

            /* ==========================================
               AUTHENTICATION VISIBILITY
            ========================================== */

            const welcomeScreen =
                document.getElementById(
                    "welcomeScreen"
                );

            const dashboardShell =
                document.getElementById(
                    "dashboardShell"
                );

            if (accounts.length > 0) {

                // Restore historical Check-In records
                // when an existing Microsoft session is detected.
                restoreREADYCheckinHistory();

                if (welcomeScreen) {
                    welcomeScreen.style.display =
                        "none";
                }

                if (dashboardShell) {
                    dashboardShell.style.display =
                        "block";
                }

                const userDisplay =
                    document.getElementById(
                        'userDisplay'
                    );

                if (userDisplay) {
                    userDisplay.textContent =
                        accounts[0].username;
                }

                const accountPanelEmail =
                    document.getElementById(
                        "accountPanelEmail"
                    );

                if (accountPanelEmail) {
                    accountPanelEmail.textContent =
                        accounts[0].username;
                }

                const userDisplayHeader =
                    document.getElementById(
                        "userDisplayHeader"
                    );

                const mobileUserDisplayHeader =
                    document.getElementById(
                        "mobileUserDisplayHeader"
                    );

                if (userDisplayHeader) {
                    userDisplayHeader.textContent =
                        "●";
                    userDisplayHeader.title =
                        accounts[0].username;
                    userDisplayHeader.style.color =
                        "#7fc97f";
                }

                if (mobileUserDisplayHeader) {
                    mobileUserDisplayHeader.textContent =
                        "●";
                    mobileUserDisplayHeader.title =
                        accounts[0].username;
                    mobileUserDisplayHeader.style.color =
                        "#7fc97f";

                    // ============================================
                    // SPRINT 21.1B-1
                    // RESTORE PRACTICE HISTORY ON APP REOPEN
                    // ============================================

                    if (
                        typeof window.synchroniseREADYPracticeHistory ===
                        "function"
                    ) {
                        window.synchroniseREADYPracticeHistory()
                            .catch(error => {
                                console.error(
                                    "Practice history startup sync failed.",
                                    error
                                );
                            });
                    }
                }

            }
            else {

                if (welcomeScreen) {
                    welcomeScreen.style.display =
                        "flex";
                }

                if (dashboardShell) {
                    dashboardShell.style.display =
                        "none";
                }

            }

        });

        const loginButton =
            document.getElementById(
                'loginButton'
            );

        if (loginButton) {

            loginButton.addEventListener(
                'click',
                async () => {
                    await signIn();

                    const { msalInstance } =
                        await import('./auth.js');

                    if (msalInstance.getActiveAccount()) {
                        restoreREADYCheckinHistory();
                    }
                }
            );

        }

        /* ==========================================
           ACCOUNT PANEL BEHAVIOUR
        ========================================== */

        const accountIndicator =
            document.getElementById(
                "userDisplayHeader"
            );

        const mobileAccountIndicator =
            document.getElementById(
                "mobileUserDisplayHeader"
            );

        const accountPanel =
            document.getElementById(
                "accountPanel"
            );

        if (accountPanel) {
            accountPanel.style.display =
                "none";
        }

        if (
            accountPanel
        ) {

            const toggleAccountPanel =
                event => {

                    event.stopPropagation();

                    if (
                        accountPanel.style.display ===
                        "none"
                    ) {

                        accountPanel.style.display =
                            "block";

                    } else {

                        accountPanel.style.display =
                            "none";

                    }

                };

            if (accountIndicator) {

                accountIndicator.addEventListener(
                    "click",
                    toggleAccountPanel
                );

            }

            if (mobileAccountIndicator) {

                mobileAccountIndicator.addEventListener(
                    "click",
                    toggleAccountPanel
                );

            }

            document.addEventListener(
                "click",
                () => {

                    accountPanel.style.display =
                        "none";

                }
            );

        }

        const signOutButton =
            document.getElementById(
                "signOutButton"
            );

        if (signOutButton) {

            signOutButton.addEventListener(
                "click",
                signOut
            );

        }

    }
);

window.testGraph = async () => {

    try {

        const token =
            await getAccessToken();

        console.log(
            'Access token acquired',
            token
        );

    }

    catch (error) {

        console.error(
            'Graph test failed',
            error
        );

    }

};

window.testDrive = async () => {

    try {

        const token =
            await getAccessToken();

        const response =
            await fetch(
                'https://graph.microsoft.com/v1.0/me/drive/special/approot:/bpcc-test.txt:/content',
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        const data =
            await response.text();


        console.log(
            'Drive response',
            data
        );

    }

    catch (error) {

        console.error(
            'Drive test failed',
            error
        );

    }

};

/* ==========================================
   BPCC ONEDRIVE STORAGE
========================================== */

export async function saveBPCCDocument(
    documentData
) {

    const token =
        await getAccessToken();

    const response =
        await fetch(
            "https://graph.microsoft.com/v1.0/me/drive/special/approot:/BPCC.json:/content",
            {
                method: "PUT",

                headers: {
                    Authorization:
                        `Bearer ${token}`,

                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        documentData,
                        null,
                        2
                    )
            }
        );

    if (!response.ok) {

        const errorText =
            await response.text();

        throw new Error(
            `OneDrive save failed: ${response.status} ${errorText}`
        );

    }

}

window.saveBPCCDocument =
    saveBPCCDocument;

window.loadBPCCDocument =
    loadBPCCDocument;

// ==========================================
// SPRINT 15.3A
// READY HISTORICAL ARCHIVE
// ==========================================
const HISTORY_FILE_URL =
    "https://graph.microsoft.com/v1.0/me/drive/special/approot:/READY-history.json:/content";

export async function saveREADYHistory(history) {
    const token = await getAccessToken();

    const response = await fetch(HISTORY_FILE_URL, {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(history, null, 2)
    });

    if (!response.ok) {
        throw new Error(
            `History save failed: ${response.status}`
        );
    }
}

export async function loadREADYHistory() {
    const token = await getAccessToken();

    const response = await fetch(HISTORY_FILE_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(
            `History load failed: ${response.status}`
        );
    }

    return await response.json();
}

// ==========================================
// SPRINT 21.1B-1
// READY PRACTICE HISTORY CLOUD STORAGE
// ==========================================

const PRACTICE_HISTORY_FILE_URL =
    "https://graph.microsoft.com/v1.0/me/drive/special/approot:/READY-practice-history.json:/content";

export async function saveREADYPracticeHistory(history) {
    if (!Array.isArray(history)) {
        throw new Error("Practice history must be an array.");
    }

    const token = await getAccessToken();

    const response = await fetch(
        PRACTICE_HISTORY_FILE_URL,
        {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(
                {
                    version: "1.0",
                    practices: history
                },
                null,
                2
            )
        }
    );

    if (!response.ok) {
        throw new Error(
            `Practice history save failed: ${response.status}`
        );
    }
}

export async function loadREADYPracticeHistory() {
    const token = await getAccessToken();

    const response = await fetch(
        PRACTICE_HISTORY_FILE_URL,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(
            `Practice history load failed: ${response.status}`
        );
    }

    const history = await response.json();

    if (
        !history ||
        !Array.isArray(history.practices)
    ) {
        throw new Error("Invalid cloud Practice history.");
    }

    return history.practices;
}

window.saveREADYPracticeHistory =
    saveREADYPracticeHistory;

window.loadREADYPracticeHistory =
    loadREADYPracticeHistory;

window.saveREADYHistory = saveREADYHistory;
window.loadREADYHistory = loadREADYHistory;

// ==========================================
// SPRINT 21.1B-2
// READY 3.0 CHECK-IN HISTORY CLOUD STORAGE
// ==========================================

const CHECKIN_HISTORY_FILE_URL =
    "https://graph.microsoft.com/v1.0/me/drive/special/approot:/READY-checkin-history.json:/content";

const CHECKIN_RETENTION_DAYS = 365;

function applyCheckinRetention(records) {
    const cutoff = new Date();

    cutoff.setDate(
        cutoff.getDate() - CHECKIN_RETENTION_DAYS
    );

    return records
        .filter(record =>
            record &&
            typeof record.id === "string" &&
            typeof record.recordedAt === "string" &&
            Number.isFinite(
                Date.parse(record.recordedAt)
            ) &&
            new Date(record.recordedAt) >= cutoff &&
            new Date(record.recordedAt) <= new Date()
        )
        .sort((a, b) =>
            Date.parse(b.recordedAt) -
            Date.parse(a.recordedAt)
        );
}

export async function saveREADYCheckinHistory(records) {
    if (!Array.isArray(records)) {
        throw new Error(
            "Check-In history must be an array."
        );
    }

    const retainedRecords =
        applyCheckinRetention(records);

    const token = await getAccessToken();

    const response = await fetch(
        CHECKIN_HISTORY_FILE_URL,
        {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(
                {
                    version: "3.0",
                    checkins: retainedRecords
                },
                null,
                2
            )
        }
    );

    if (!response.ok) {
        throw new Error(
            `Check-In history save failed: ${response.status}`
        );
    }

    // ==========================================
    // SPRINT 21.1B-2
    // CHECK-IN CLOUD SAVE CONFIRMATION
    // ==========================================

    console.log(
        "READY Check-In history saved to OneDrive.",
        {
            file: "READY-checkin-history.json",
            records: retainedRecords.length,
            status: response.status
        }
    );

    return retainedRecords;
}

export async function loadREADYCheckinHistory() {
    const token = await getAccessToken();

    const response = await fetch(
        CHECKIN_HISTORY_FILE_URL,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (response.status === 404) {
        return [];
    }

    if (!response.ok) {
        throw new Error(
            `Check-In history load failed: ${response.status}`
        );
    }

    const documentData = await response.json();

    if (
        !documentData ||
        !Array.isArray(documentData.checkins)
    ) {
        throw new Error(
            "Invalid Check-In history archive."
        );
    }

    return applyCheckinRetention(
        documentData.checkins
    );
}

window.saveREADYCheckinHistory =
    saveREADYCheckinHistory;

window.loadREADYCheckinHistory =
    loadREADYCheckinHistory;

export async function loadBPCCDocument() {

    const token =
        await getAccessToken();

    const response =
        await fetch(
            "https://graph.microsoft.com/v1.0/me/drive/special/approot:/BPCC.json:/content",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    if (!response.ok) {

        return null;

    }

    console.log(
        "BPCC.json loaded from OneDrive",
        await response.clone().text()
    );

    return await response.json();

}

window.loadBPCCDocument =
    loadBPCCDocument;