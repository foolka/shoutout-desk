const {_electron:electron}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {Store}=require('../core/store.cjs');
const root=path.resolve(__dirname,'..'),output=path.join(root,'test-output');fs.mkdirSync(output,{recursive:true});
const profile=fs.mkdtempSync(path.join(output,'editor-window-')),db=path.join(profile,'shoutouts.sqlite'),seed=new Store(db);
seed.rememberAccount('123','owner');seed.add('friend');seed.close();
const env={...process.env,SHOUTOUT_DESK_TEST_DATA:profile};delete env.ELECTRON_RUN_AS_NODE;
let instance;

// The actual Electron X and application quit must wait for a renderer decision.
(async()=>{
	const exe=process.argv[2]&&path.resolve(process.argv[2]);
	instance=await electron.launch({...(exe?{executablePath:exe}:{}),args:exe?['--smoke-test']:[root,'--smoke-test'],env});
	const main=await instance.firstWindow();await main.waitForFunction(()=>window.desk);
	const open=async()=>{const created=instance.waitForEvent('window');await main.evaluate(()=>window.desk.command('badges'));const page=await created;await page.waitForFunction(()=>document.querySelector('#scene-clipRadius'));return page;};
	let editor=await open();await editor.locator('#f-fontSize').fill('33');
	await instance.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows().find(w=>w.webContents.getURL().includes('/editor')).close());
	await editor.locator('#editor-unsaved[open]').waitFor();await editor.locator('#editor-unsaved-stay').click();assert(!editor.isClosed());
	await instance.evaluate(({app})=>app.quit());await editor.locator('#editor-unsaved[open]').waitFor();
	await editor.locator('#editor-unsaved-stay').click();assert(!main.isClosed());
	await editor.locator('#editor-close').click();const editorClosed=editor.waitForEvent('close');await editor.locator('#editor-unsaved-save').click();await editorClosed;assert(!main.isClosed());
	editor=await open();assert.equal(await editor.locator('#f-fontSize').inputValue(),'33');await editor.locator('#scene-clipRadius').fill('90');
	await instance.evaluate(({app})=>app.quit());await editor.locator('#editor-unsaved[open]').waitFor();
	const closed=instance.waitForEvent('close');await editor.locator('#editor-unsaved-discard').click();await closed;instance=null;
	const check=new Store(db);try{assert.equal(check.meta('badges:config:123').style.fontSize,33);assert.equal(check.meta('showcase:config:123'),null);}finally{check.close();}
	console.log('Electron editor: native X, cancel quit, save and close, reopen, discard and quit passed.');
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{if(instance){await instance.evaluate(({BrowserWindow})=>{for(const w of BrowserWindow.getAllWindows())w.destroy();}).catch(()=>{});await instance.close().catch(()=>{});}});
