# Diaspora Mall — Flutter Android Application

A high-density mobile marketplace inspired by Jumia, built with Dart & Flutter.

## Features
- **General Market (Randomized & Preference-Driven):**
  - Instant shuffle button for spontaneous product discovery.
  - Category filters: Supermarket, Fashion, Tech & Phones, Beauty, Home, Under $50, Flash Deals, Verified Hubs.
- **User Profile & User Listings:**
  - Dedicated profile view for each user showing their bio, location, verification badge, and all their active market listings.
  - In-app "Sell / Post Listing" flow to publish new products immediately to the profile and General Market.
- **Jumia-style High Density Design:**
  - Flash sales countdown ticker.
  - Express verification badges and discount percentages.
  - Compact 2-column mobile grid layout.
- **GitHub Automated Deployment:**
  - Includes `.github/workflows/android_deploy.yml` to automatically build release APKs and Google Play App Bundles (AAB) on every GitHub push.

## How to Deploy via GitHub
1. Commit and push the `flutter_app` folder to your GitHub repository.
2. Go to the **Actions** tab on your GitHub repository.
3. The `Build & Deploy Android Flutter App` workflow will automatically run.
4. Download the compiled `diaspora-mall-release-apk` and `diaspora-mall-release-aab` artifacts from the GitHub Actions run summary.
