import { GoogleAdMob } from '@apps-in-toss/web-framework';

// Rewarded ad state management
let isRewardedAdLoaded = false;
let rewardedAdCleanup: (() => void) | null = null;

// Test Ad ID for development/testing
//const TEST_AD_ID = 'ait-ad-test-rewarded-id';
const TEST_AD_ID = 'ait.v2.live.177970155fdf4cc4';

export async function prepareRewardedAd() {
    try {
        // Check if we're in a browser environment (dev mode)
        if (typeof window !== 'undefined' && !(window as any).ReactNativeWebView) {
            console.log('🔧 Dev mode: Skipping ad preload (browser environment)');
            return;
        }

        if (GoogleAdMob.loadAppsInTossAdMob.isSupported() !== true) {
            console.warn('⚠️ AdMob not supported');
            return;
        }

        const cleanup = GoogleAdMob.loadAppsInTossAdMob({
            options: { adGroupId: TEST_AD_ID },
            onEvent: (event) => {
                if (event.type === 'loaded') {
                    console.log('✅ Rewarded ad loaded');
                    isRewardedAdLoaded = true;
                    cleanup();
                }
            },
            onError: (error) => {
                console.error('❌ Rewarded Ad Preload Failed:', error);
                isRewardedAdLoaded = false;
                if (cleanup) cleanup();
            }
        });
    } catch (error) {
        console.warn('⚠️ prepareRewardedAd Error:', error);
    }
}

export function showRewardedAd(): Promise<{ rewarded: boolean }> {
    return new Promise((resolve) => {
        // Check if we're in a browser environment (dev mode)
        if (typeof window !== 'undefined' && !(window as any).ReactNativeWebView) {
            console.log('🔧 Dev mode: Allowing action without ad (browser environment)');
            resolve({ rewarded: true });
            return;
        }

        if (!isRewardedAdLoaded) {
            console.warn('⚠️ Rewarded ad not loaded');
            prepareRewardedAd(); // Try to load for next time
            resolve({ rewarded: false }); // Return false when ad not loaded
            return;
        }

        try {
            if (GoogleAdMob.showAppsInTossAdMob.isSupported() !== true) {
                console.warn('⚠️ showAppsInTossAdMob not supported');
                resolve({ rewarded: true });
                return;
            }

            GoogleAdMob.showAppsInTossAdMob({
                options: { adGroupId: TEST_AD_ID },
                onEvent: (event) => {
                    switch (event.type) {
                        case 'dismissed':
                            isRewardedAdLoaded = false;
                            prepareRewardedAd(); // Preload next ad
                            resolve({ rewarded: true });
                            break;
                        case 'failedToShow':
                            console.warn('⚠️ 보상형 광고 표시 실패');
                            isRewardedAdLoaded = false;
                            resolve({ rewarded: false });
                            break;
                    }
                },
                onError: (error) => {
                    console.error('❌ Failed to show Rewarded Ad:', error);
                    isRewardedAdLoaded = false;
                    resolve({ rewarded: false });
                }
            });
        } catch (error) {
            console.error('❌ Error calling showRewardedAd:', error);
            resolve({ rewarded: false });
        }
    });
}
