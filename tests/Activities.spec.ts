import {test, expect} from '@playwright/test';
import ActivitiesPage from '../pages/Activities/ActivitiesPage';
test('search activities', async ({page}) => {
    await page.goto('https://www.agoda.com/?cid=1922896&tag=7adbeb35-4108-414c-9559-32893b4cdfe5&gclid=Cj0KCQjws83OBhD4ARIsACblj18DfWBGP5ZTXZlEu0sqB-Cs0CPWLmuXAR1dhqCowcSkjxu0Bj7ElEEaArCfEALw_wcB&ds=EBlsEgh9IB5%2FSxDj', {waitUntil:'domcontentloaded'});
    const activitiesPage = new ActivitiesPage(page);
    await activitiesPage.searchActivities();
})