# E-Commerce Store - React Native App

## Overview

A React Native e-commerce application built with Expo (SDK 58, New Architecture). The app provides a complete shopping experience with authentication, product browsing, cart management, favorites, and multi-language support. It uses DummyJSON as the backend API for product data and Firebase for authentication.

### Key Features

- **Authentication**: Firebase Authentication with signup/login functionality
- **Auto-lock**: Locks when the app goes to the background. Unlocks via biometrics (with password fallback)
- **Product Browsing**: Browse all products, filter by categories, and view detailed product information with reviews
- **Shopping Cart**: Add/remove products, manage quantities with persistent storage
- **Favorites**: Save favorite products for quick access
- **Categories**: Dynamic category navigation with category-specific product listings
- **Multi-language Support**: Full localization support for English and Arabic (RTL)
- **Offline Support**: Persists React Query cache using MMKV for offline visibility on relaunch
- **Theme**: Light/dark theme driven by CSS variables (NativeWind `colorScheme`), with a manual toggle or follow-system option — switching re-renders only the components that use theme colors
- **Image Caching**: Product images load through `expo-image` with memory + disk caching and a smooth fade-in
- **User Profile**: View and manage user settings, language preferences, and theme

## Demo User

- **email**: `example@gmail.com`
- **Password**: `Ex77$Store`

## 📱 Screenshots

<div align="center">

### App Interface - White & English

<img src="src/assets/screenshots/login_light.jpg" width="250" alt="Login light & English Screen"/>
<img src="src/assets/screenshots/signup-light.jpg" width="250" alt="Sign-Up light & English Screen"/>
<img src="src/assets/screenshots/products_light.jpg" width="250" alt="All products light & English Screen"/>
<img src="src/assets/screenshots/categories_light.jpg" width="250" alt="All categories light & English Screen"/>
<img src="src/assets/screenshots/profile_light.jpg" width="250" alt="Profile light & English Screen"/>
<img src="src/assets/screenshots/empty_cart_light.jpg" width="250" alt="Empty cart light & English Screen"/>
<img src="src/assets/screenshots/cart_light.jpg" width="250" alt="Cart light & English Screen"/>
<img src="src/assets/screenshots/favorite_light.jpg" width="250" alt="Favorite light & English Screen"/>
<img src="src/assets/screenshots/product_details_light.jpg" width="250" alt="Product details light & English Screen"/>

</div>

<div align="center">

### App Interface - Dark & Arabic

<img src="src/assets/screenshots/login_dark.jpg" width="250" alt="Login dark & Arabic Screen"/>
<img src="src/assets/screenshots/signup_dark.jpg" width="250" alt="Sign-Up dark & Arabic Screen"/>
<img src="src/assets/screenshots/products_dark.jpg" width="250" alt="All products dark & Arabic Screen"/>
<img src="src/assets/screenshots/categories_dark.jpg" width="250" alt="All categories dark & Arabic Screen"/>
<img src="src/assets/screenshots/profile_dark.jpg" width="250" alt="Profile dark & Arabic Screen"/>
<img src="src/assets/screenshots/empty_cart_dark.jpg" width="250" alt="Empty cart dark & Arabic Screen"/>
<img src="src/assets/screenshots/cart_dark.jpg" width="250" alt="Cart dark & Arabic Screen"/>
<img src="src/assets/screenshots/favorite_dark.jpg" width="250" alt="Favorite dark & Arabic Screen"/>
<img src="src/assets/screenshots/product_details_dark.jpg" width="250" alt="Product details dark & Arabic Screen"/>

</div>

<!-- ## 📽️ Video preview

https://github.com/user-attachments/assets/0c0bc89d-31a3-4056-b065-b81d0b58a5c0 -->

## Setup Steps and How to Run

### Prerequisites

- Node.js (v24 recommended — the version used in CI)
- npm as package manager

### Installation

<!-- You can download the APK direct on Android from here [Download APK](https://drive.google.com/file/d/1Mx0GTIrcACXdyeRkCVowM-ghPGtzAh_N/view?usp=sharing)

OR run the project locally following these steps -->

1. **Clone the Repository:**

   ```bash
   git clone https://github.com/MostafaHamdy3/E_Commerce_store
   cd E_Commerce_store
   ```

2. **Install Dependencies:**

   ```bash
   npm install
   ```

3. **Environment Configuration:**
   - Ensure device supports biometrics (tested on iOS/Android emulators with fallback)

### Running the App

```bash
npx expo prebuild

npm run android
# or
npm run ios
```

### Quality Checks

| Command                | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run typecheck`    | TypeScript type check (`tsc --noEmit`)             |
| `npm run lint`         | ESLint (fails on any warning)                      |
| `npm run format:check` | Prettier format check (`npm run format` to fix)    |
| `npm test`             | Jest + React Native Testing Library                |
| `npm run test:ci`      | Tests with coverage                                |
| `npm run check`        | All of the above — the same steps run in GitHub CI |

## 📁 Project Structure

The project uses a **feature-based** structure: an `app/` shell, one folder per feature, and cross-feature code in `shared/`.

```
src/
├── assets/                     # Fonts, images, SVGs, bootsplash, screenshots
├── app/                        # App shell
│   ├── navigation/             # AppNavigator (root stack + bottom tabs), route types
│   ├── providers/              # React Query provider & cache persistence
│   └── store.ts                # Redux store
├── features/                   # One folder per feature (screens, components, hooks, services, store, utils)
│   ├── auth/                   # Login, Signup, biometric LockModal
│   ├── products/               # Products list, product details, reviews
│   ├── categories/             # Categories & category products
│   ├── cart/                   # Cart screen & persistence
│   ├── favorites/              # Favorites screen & persistence
│   ├── profile/                # Profile & settings (language, theme)
│   └── network/                # Connectivity tracking & offline screen
└── shared/                     # Feature-agnostic code
    ├── components/             # Common UI (Button, Header, CachedImage, ThemedIcon, modals...)
    ├── hooks/                  # Shared hooks
    ├── i18n/                   # i18next setup + English/Arabic translations
    ├── services/               # Shared Axios instance
    ├── theme/                  # Theme variables & provider
    ├── utils/                  # MMKV storage, constants, helpers
    └── test-utils/             # Shared test builders
```

Imports use path aliases: `@/` → `src/` and `@root/` → project root (e.g. `import { storage } from "@/shared/utils/storage"`).

## Tech Stack 🛠️

<div align="center">

| Category             | Technologies                                                                                                                                                                                                                                                                                                                                   |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**         | ![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)            |
| **Backend**          | ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black) ![DummyJSON](https://img.shields.io/badge/DummyJSON-FF6B6B?style=for-the-badge&logo=json&logoColor=white)                                                                                                                          |
| **Navigation**       | ![React Navigation](https://img.shields.io/badge/React_Navigation-6F52FF?style=for-the-badge)                                                                                                                                                                                                                                                  |
| **Data Fetching**    | ![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white) ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)                                                                                                                        |
| **Storage**          | ![MMKV](https://img.shields.io/badge/MMKV-4CAF50?style=for-the-badge)                                                                                                                                                                                                                                                                          |
| **Images**           | ![Expo Image](https://img.shields.io/badge/Expo_Image-000020?style=for-the-badge&logo=expo&logoColor=white)                                                                                                                                                                                                                                    |
| **State Management** | ![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)                                                                                                                                                                                                                             |
| **Validation**       | ![Formik](https://img.shields.io/badge/Formik-2563EB?style=for-the-badge) ![Yup](https://img.shields.io/badge/Yup-FFA500?style=for-the-badge)                                                                                                                                                                                                  |
| **Styling**          | ![NativeWind](https://img.shields.io/badge/NativeWind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)                                                                                                                                                                                                                             |
| **Localization**     | ![i18next](https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white)                                                                                                                                                                                                                                       |
| **Security**         | ![Biometrics](https://img.shields.io/badge/Biometrics-00C853?style=for-the-badge)                                                                                                                                                                                                                                                              |
| **Testing**          | ![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white) ![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=for-the-badge&logo=testing-library&logoColor=white)                                                                                                               |
| **Code Quality**     | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white) |

</div>

## Author 👨‍💻

<div align="center">

**Mostafa Hamdy**
React Native | EXPO Developer - Software Engineering

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mostafa7amdy.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/🔗_LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mostafa-7amdy/)
[![Email](https://img.shields.io/badge/📧_Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mostafa44hamdy@gmail.com)

</div>
