// Routing only. Firestore rules enforce access.
const databaseMode = new URLSearchParams(location.search).get('mode');
const isTestMode = databaseMode === 'test' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const isProduction = databaseMode === null && location.protocol === 'https:' &&
    ['spells.top','www.spells.top'].includes(location.hostname);
const isLocalPreview = !isProduction && !isTestMode;
const collectionName = isTestMode ? 'checkins_test' : isProduction ? 'checkins_v2' : null;
const adminCollection = isTestMode ? 'checkin_admins_test' : isProduction ? 'checkin_admins_v2' : null;
if (isTestMode) {
    document.title = '[数据库测试] ' + document.title;
    for (const link of document.querySelectorAll('a[href="checkin.html"],a[href="checkin-admin.html"]')) {
        link.search = '?mode=test';
    }
}
