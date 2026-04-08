import report from 'multiple-cucumber-html-reporter';

const currentDateTime = new Date().toLocaleString();

report.generate({
    jsonDir: 'reports',
    reportPath: 'reports/html-report',
    reportName: 'Playwright Cucumber Execution Report',
    pageTitle: 'Automation Test Report',
    displayDuration: true,

    metadata: {
        browser: {
            name: 'chrome',
            version: 'latest'
        },
        device: 'Local Machine',
        platform: {
            name: 'macOS'
        }
    },

    customData: {
        title: 'Execution Info',
        data: [
            { label: 'Project', value: 'Playwright Cucumber TypeScript Framework' },
            { label: 'Execution Date & Time', value: currentDateTime },
            { label: 'Environment', value: 'QA' },
            { label: 'Browser', value: 'Chrome' }
        ]
    }
});
