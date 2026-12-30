import {
    PublicClientApplication
} from "@azure/msal-browser";

const msalConfig = {
    auth: {
        clientId:
            "40ab556a-57e0-4b8f-a544-368ba7ffcfb0",

        authority:
            "https://login.microsoftonline.com/common",

        redirectUri:
            window.location.origin +
            "/baseball-performance-command-centre/auth.html"
    }
};

export const msalInstance =
    new PublicClientApplication(
        msalConfig
    );

await msalInstance.initialize();

export const loginRequest = {
    scopes: [
        "User.Read",
        "Files.ReadWrite.AppFolder"
    ],

    prompt: "select_account"
};

export async function signIn() {


    try {

        const result =
            await msalInstance.loginPopup(
                loginRequest
            );

        msalInstance.setActiveAccount(
            result.account
        );

        const userDisplay =
            document.getElementById(
                'userDisplay'
            );

        if (userDisplay) {

            userDisplay.textContent =
                result.account.username;

        }

        const accountPanelEmail =
            document.getElementById(
                "accountPanelEmail"
            );

        if (accountPanelEmail) {

            accountPanelEmail.textContent =
                result.account.username;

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
                result.account.username;
            userDisplayHeader.style.color =
                "#7fc97f";
        }

        if (mobileUserDisplayHeader) {
            mobileUserDisplayHeader.textContent =
                "●";
            mobileUserDisplayHeader.title =
                result.account.username;
            mobileUserDisplayHeader.style.color =
                "#7fc97f";
        }

        console.log(
            'Login successful',
            result
        );

        const welcomeScreen =
            document.getElementById(
                "welcomeScreen"
            );

        const dashboardShell =
            document.getElementById(
                "dashboardShell"
            );

        if (welcomeScreen) {
            welcomeScreen.style.display =
                "none";
        }

        // Restore Dashboard before revealing the application.
        if (typeof window.showTab === "function") {
            window.showTab("dash");
        }

        if (dashboardShell) {
            dashboardShell.style.display =
                "block";
        }

        if (
            typeof window.load ===
            "function"
        ) {
            await window.load();

            // ============================================
            // SPRINT 21.1B-1
            // RESTORE PRACTICE HISTORY AFTER SIGN-IN
            // ============================================

            if (
                typeof window.synchroniseREADYPracticeHistory ===
                "function"
            ) {
                window.synchroniseREADYPracticeHistory()
                    .catch(error => {
                        console.error(
                            "Practice history restoration failed.",
                            error
                        );
                    });
            }

        }

    }



    catch (error) {

        console.error(
            'Login failed',
            error
        );

    }

}

// ============================================
// SIGN OUT
// ============================================

export function signOut() {

    msalInstance.setActiveAccount(
        null
    );

    const welcomeScreen =
        document.getElementById(
            "welcomeScreen"
        );

    const dashboardShell =
        document.getElementById(
            "dashboardShell"
        );

    const accountPanel =
        document.getElementById(
            "accountPanel"
        );

    const accountPanelEmail =
        document.getElementById(
            "accountPanelEmail"
        );

    const userDisplay =
        document.getElementById(
            "userDisplay"
        );

    const userDisplayHeader =
        document.getElementById(
            "userDisplayHeader"
        );

    const mobileUserDisplayHeader =
        document.getElementById(
            "mobileUserDisplayHeader"
        );

    if (welcomeScreen) {
        welcomeScreen.style.display =
            "flex";
    }

    if (dashboardShell) {
        dashboardShell.style.display =
            "none";
    }

    if (accountPanel) {
        accountPanel.style.display =
            "none";
    }

    if (accountPanelEmail) {
        accountPanelEmail.textContent =
            "Not signed in";
    }

    if (userDisplay) {
        userDisplay.textContent =
            "Not signed in";
    }

    if (userDisplayHeader) {

        userDisplayHeader.title =
            "Account Status";

        userDisplayHeader.style.color =
            "#dc4444";

    }

    if (mobileUserDisplayHeader) {

        mobileUserDisplayHeader.title =
            "Account Status";

        mobileUserDisplayHeader.style.color =
            "#dc4444";

    }

}


export async function getAccessToken() {

    let account =
        msalInstance.getActiveAccount();

    if (!account) {

        const accounts =
            msalInstance.getAllAccounts();

        if (accounts.length === 0) {

            throw new Error(
                "No signed-in account found."
            );

        }

        account = accounts[0];

        msalInstance.setActiveAccount(
            account
        );

    }

    const response =
        await msalInstance.acquireTokenSilent({

            scopes: [
                "User.Read",
                "Files.ReadWrite.AppFolder"
            ],

            account

        });

    return response.accessToken;

}