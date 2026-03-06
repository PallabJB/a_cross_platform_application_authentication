# HB Plus Authentication Portal

This is an Expo-based React Native application that provides a secure authentication portal restricted to a specific enterprise domain (`@hbplus.fit`).

## Setup Instructions

1. **Install Dependencies:**
   Make sure you have Node.js installed. Navigate to the project root and run:
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Copy the provided `.env.example` to `.env` and fill in your Firebase configuration values:
   ```bash
   cp .env.example .env
   ```
   Add your Firebase App parameters (API Key, Auth Domain, Project Id, etc.) to the `.env` file. 

3. **Demo Mode (No Firebase Credentials):**
   If you want to test the domain restriction logic without configuring Firebase, keep your `.env` file named something else (like `.envbackup`) so the app defaults to "Demo Mode", which allows manual email input simulation.
   ```bash
   mv .env .envbackup
   ```

4. **Run the Application:**
   Start the Expo development server:
   ```bash
   npm start
   ```
   To run specifically on the web:
   ```bash
   npm run web
   ```
   To run on Android/iOS (requires an emulator or a physical device with Expo Go):
   ```bash
   npm run android
   # or
   npm run ios
   ```

## Authentication Flow

The application utilizes Firebase Authentication alongside Expo AuthSession to handle the OAuth flow securely across different platforms (Web, iOS, and Android).

1. **Login Trigger:** The user clicks the "Login with Google" button on the `LoginScreen`.
2. **Provider Pop-up/Redirect:** 
   - On the web, it triggers `signInWithPopup` using Firebase's `GoogleAuthProvider`.
   - On native platforms, it triggers an Expo AuthSession via `promptAsync()` to open a secure web view for Google login.
3. **Demo/Mock Mode:** If Firebase credentials are not provided in the environment, the application falls back to a "Demo Mode". The user can type an arbitrary email address in the input field to simulate logging in and test the domain restriction logic.
4. **State Management:** The authentication state is globally managed via `AuthContext.js`, which handles loading spinners, error messages, and retaining the user session using `onAuthStateChanged`.

## How Domain Restriction Works

The application implements a strict domain policy to ensure that only authorized personnel can access the portal. 

1. **Domain Definition:** The allowed domain is explicitly defined in `src/context/AuthContext.js` as:
   ```javascript
   const ALLOWED_DOMAIN = 'hbplus.fit';
   ```
2. **Validation Logic:** 
   After a successful authentication response from Google, the user's email address is evaluated before access is granted.
   ```javascript
   if (email.endsWith(`@${ALLOWED_DOMAIN}`)) {
       // Proceed to Dashboard
       setUser({ ...res.user, role: 'User' });
   } else {
       // Access Denied
       await signOut(auth);
       setError(`Access restricted. Please login using your official @${ALLOWED_DOMAIN} email.`);
   }
   ```
3. **Access Denied:** If an individual attempts to log in with an unauthorized email (e.g., a personal `@gmail.com` account), the application immediately signs them out of Firebase and displays an error message on the Login screen, preventing them from accessing the internal application routes.
