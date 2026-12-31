// From the project root, run with Node.js, playwright-core and a local Chrome.
const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const home = path.resolve('index.html');
const output = 'test-results';
fs.mkdirSync(output,{recursive:true});
const server = http.createServer((req,res) => {
    if (!['/', '/index.html'].includes(new URL(req.url, 'http://localhost').pathname)) {
        res.writeHead(404);
        return res.end();
    }
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
    fs.createReadStream(home).pipe(res);
});
const errors = [];
async function run(browser,origin,offline) {
    const context = await browser.newContext({locale:'zh-CN',viewport:{width:1440,height:900}});
    context.setDefaultTimeout(5000);
    await context.route('https://**',r=>r.abort());
    context.on('page',page=>{
        page.on('pageerror',e=>errors.push(e.stack));
        page.on('dialog',d=>d.accept(d.type()==='prompt'?'1':undefined));
    });
    const page = await context.newPage();
    const input = page.locator('#eventName');
    const text = id => page.locator('#'+id).textContent();
    const capture = async (name, target = page) => {
        await target.screenshot({path:path.join(output,name+'.png'),fullPage:true,animations:'disabled'});
    };
    try {
        await page.goto(origin);
        if (!offline) {
            for(const [width,height] of [[320,640],[390,844],[768,1024],[1024,768],[1366,768],[1440,900]]) {
                await page.setViewportSize({width,height});
                await capture('console-'+width);
                const dimensions = await page.evaluate(()=>({
                    content:document.documentElement.scrollWidth, bottom:document.querySelector('#controlBtn').getBoundingClientRect().bottom
                }));
                console.log(width,dimensions);
                if(dimensions.content>width+1 || dimensions.bottom>height) errors.push('Layout at '+width);
            }
        }
        const title = '星光之夜 · 年度盛典';
        await input.fill(title);
        await input.press('Enter');
        assert.equal(await text('activityTitle'),title);
        await page.reload();
        assert.equal(await input.inputValue(),title);
        await input.fill('取消这次修改');
        await input.press('Escape');
        assert.equal(await text('activityTitle'),title);
        await page.click('.example-btn');
        await page.locator('.preset-item').first().click();
        assert.equal(await text('batchValue'),'3');
        await page.click('#themeBtn');
        if (!offline) await capture('console-night');
        const popup = context.waitForEvent('page');
        await page.click('#btnDirector');
        const screen = await popup;
        await screen.getByText(title,{exact:true}).waitFor();
        await input.fill('星光之夜 · 现场抽奖');
        assert.equal(await screen.locator('#activityTitle').textContent(),title);
        await input.blur();
        await screen.getByText('星光之夜 · 现场抽奖',{exact:true}).waitFor();
        await page.click('#inspectPool');
        await page.fill('#poolQuery','99');
        assert.equal(await page.locator('.pool-badge').count(),1);
        assert.equal(await screen.locator('#poolModal').count(),0);
        await page.keyboard.press('Escape');
        await page.click('#controlBtn');
        await screen.locator('#numberDisplay:not(.waiting) span').first().waitFor();
        await page.click('#controlBtn');
        await screen.locator('#resultModal').waitFor();
        const winners = await page.locator('#modalNumber span').allTextContents();
        assert.equal(new Set(winners).size,3);
        assert.deepEqual(await screen.locator('#modalNumber span').allTextContents(),winners);
        assert.equal(await text('leftTotal'),'97');
        if (!offline) await capture('audience',screen);
        await page.click('#modalCloseBtn');
        await screen.locator('#resultModal').waitFor({state:'hidden'});
        await page.click('#btnDirector');
        await page.click('.invalid-btn');
        assert.equal(await text('leftTotal'),'100');
        await page.click('.invalid-btn');
        assert.equal(await text('leftTotal'),'97');
        if (offline) return;
        const download = async selector => {
            const pending = page.waitForEvent('download');
            await page.click(selector);
            return await pending;
        };
        await page.click('#snapMenu summary');
        const backup = await download('#btnExportState');
        const state = JSON.parse(fs.readFileSync(await backup.path(),'utf8'));
        assert.equal(state.eventName,'星光之夜 · 现场抽奖');
        assert.equal(state.drawn.length,3);
        for (const id of ['#btnExportLog','#btnGeneratePoster']) {
            assert((await download(id)).suggestedFilename().includes('星光之夜'));
        }
        await page.locator('#importListInput').setInputFiles({
            name:'demo.txt', mimeType:'text/plain',buffer:Buffer.from('林夏\n周叶\n林夏\n方南')
        });
        await page.locator('#customPoolAlert').waitFor();
        assert.equal(await text('leftTotal'),'3');
        await page.click('#langBtn');
        assert.equal(await text('activityTitle'),state.eventName);
        await page.click('#statsTitleWrap h2');
        await page.setViewportSize({width:390,height:844});
        await capture('english-mobile');
        await page.locator('#importStateInput').setInputFiles(await backup.path());
        await page.waitForFunction(()=>document.getElementById('leftTotal').textContent==='97');
        assert.equal(await input.inputValue(),state.eventName);
        console.log('Passed subtitle, paired screen, draw, rollback, snapshot, CSV, poster and list checks.');
    } catch(err) {
        await capture('failure-'+(offline?'file':'http')).catch(()=>{});
        throw err;
    } finally {
        await context.close();
    }
}
(async()=>{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const browser=await chromium.launch({executablePath:process.env.CHROME_BIN || 'google-chrome'});
    try {
        await run(browser,'http://127.0.0.1:'+server.address().port+'/',false);
        await run(browser,pathToFileURL(home).href,true);
        assert.deepEqual(errors,[]);
    } finally {
        await browser.close();
    }
})().catch(e=>{console.error(e,errors);process.exitCode=1}).finally(()=>server.close());
