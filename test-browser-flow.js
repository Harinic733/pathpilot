const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACTS_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\f3ad399b-0274-4af1-b64c-9b714920e46d';

async function runBrowserFlow() {
  console.log('Starting automated browser flow testing for PathPilot...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1400,900'],
    defaultViewport: { width: 1400, height: 900, deviceScaleFactor: 2 },
  });

  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));

    // 1. Navigate to application
    console.log('Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await page.waitForSelector('#load-demo-student-btn');

    // Screenshot 1: Initial Profile View
    console.log('Capturing Screenshot 1: Initial Profile View');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '01_step1_profile_initial.png'),
      fullPage: false,
    });

    // 2. Click "Load Demo Student"
    console.log('Clicking "Load Demo Student" button...');
    await page.click('#load-demo-student-btn');
    await new Promise((r) => setTimeout(r, 600));

    // Screenshot 2: Demo Student Loaded
    console.log('Capturing Screenshot 2: Demo Student Loaded');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '02_step1_demo_student_loaded.png'),
      fullPage: false,
    });

    // 3. Click "Find My Top 3 Career Matches"
    console.log('Clicking "#generate-matches-btn" button...');
    const btnDisabled = await page.$eval('#generate-matches-btn', b => b.disabled);
    console.log('Is button disabled before click?', btnDisabled);
    await page.click('#generate-matches-btn');
    console.log('Clicked. Waiting 2 seconds...');
    await new Promise((r) => setTimeout(r, 2000));
    const bodySnippet = await page.evaluate(() => document.body.innerText.slice(0, 300));
    console.log('Body snippet after 2s:', bodySnippet.replace(/\n+/g, ' '));

    // Wait for career matches to render
    await page.waitForFunction(
      () => document.body.innerText.includes('Analyze Skill Gap & Roadmap') || document.body.innerText.includes('Top 3 Career Trajectories'),
      { timeout: 15000 }
    );
    await new Promise((r) => setTimeout(r, 1000));

    // Scroll to see the 3 career cards
    await page.evaluate(() => {
      window.scrollBy({ top: 400, behavior: 'instant' });
    });
    await new Promise((r) => setTimeout(r, 500));

    // Screenshot 3: Career Matches
    console.log('Capturing Screenshot 3: Top 3 Career Matches');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '03_step1_career_matches.png'),
      fullPage: false,
    });

    // 4. Select the top match ("Full-Stack AI Engineer") to proceed to Step 2
    console.log('Selecting career to proceed to Step 2 (Skill-Gap Analyzer)...');
    const selectButtons = await page.$$('button');
    let clicked = false;
    for (const btn of selectButtons) {
      const text = await (await btn.getProperty('innerText')).jsonValue();
      if (text && text.toUpperCase().includes('ANALYZE SKILL GAP')) {
        await btn.click();
        clicked = true;
        break;
      }
    }

    if (!clicked) {
      throw new Error('Could not find Analyze Skill Gap button');
    }

    // Wait for Step 2 to render
    await page.waitForFunction(
      () => document.body.innerText.includes('Competency Radar Benchmark') && document.body.innerText.includes('Missing Skills & Gap Priority'),
      { timeout: 10000 }
    );
    // Scroll down so the radar chart and missing skills are in view
    await page.evaluate(() => {
      window.scrollBy({ top: 220, behavior: 'instant' });
    });
    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 4: Skill-Gap Analyzer with Radar Chart
    console.log('Capturing Screenshot 4: Skill-Gap Analyzer with Radar Chart');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '04_step2_skill_gap_radar.png'),
      fullPage: false,
    });

    // 5. Proceed to Step 3: Learning Roadmap
    console.log('Proceeding to Step 3: 12-Week Roadmap...');
    await page.waitForSelector('#proceed-to-roadmap-btn');
    await page.click('#proceed-to-roadmap-btn');

    // Wait for Roadmap view
    await page.waitForFunction(
      () => document.body.innerText.includes('Learning Roadmap') && document.body.innerText.includes('Phase 1'),
      { timeout: 10000 }
    );
    await new Promise((r) => setTimeout(r, 1000));

    // Screenshot 5: 12-Week Roadmap Initial View
    console.log('Capturing Screenshot 5: 12-Week Roadmap Initial View');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '05_step3_roadmap_initial.png'),
      fullPage: false,
    });

    // 6. Interactive test: Click several milestone checkboxes and verify progress bar updates
    console.log('Toggling milestone checkboxes to test interactive progress bar...');
    const labels = await page.$$('label input[type="checkbox"]');
    console.log(`Found ${labels.length} milestone checkboxes.`);

    // Check first 4 checkboxes
    for (let i = 0; i < Math.min(4, labels.length); i++) {
      await labels[i].click();
      await new Promise((r) => setTimeout(r, 200));
    }

    await new Promise((r) => setTimeout(r, 800));

    // Check progress percentage text
    const progressText = await page.evaluate(() => {
      return document.querySelector('#roadmap-progress-bar')?.parentElement?.parentElement?.innerText || '';
    });
    console.log('Progress dashboard text:', progressText.replace(/\n+/g, ' '));

    // Scroll to top to capture updated progress bar
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 600));

    // Screenshot 6: Roadmap with interactive progress bar updated
    console.log('Capturing Screenshot 6: Roadmap with Interactive Progress Bar Active');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '06_step3_roadmap_progress_bar_active.png'),
      fullPage: false,
    });

    // Scroll down to show checked items
    await page.evaluate(() => window.scrollBy({ top: 400, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 400));

    // Screenshot 7: Scrolled view with checked milestones
    console.log('Capturing Screenshot 7: Roadmap Scrolled Milestones Checked');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, '07_step3_roadmap_tasks_checked.png'),
      fullPage: false,
    });

    console.log('All automated browser tests completed successfully!');
  } catch (error) {
    console.error('Browser testing failed:', error);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runBrowserFlow();
