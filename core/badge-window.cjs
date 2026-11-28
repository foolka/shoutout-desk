const {randomUUID}=require('node:crypto');

// Keep the app alive while the renderer resolves unsaved edits.
function manageBadgeWindow(window,ipcMain,onQuit){
	let ready=false,pending=null,approved=false;
	const valid=event=>event.sender===window.webContents&&event.senderFrame===window.webContents.mainFrame;
	const request=(type,url)=>{
		if(pending){window.focus();return;}
		if(!ready){if(type==='navigate')void window.loadURL(url);else if(type==='quit'){approved=true;window.destroy();onQuit();}else{approved=true;window.close();}return;}
		pending={id:randomUUID(),type,url};window.webContents.send('badge-editor-action',{id:pending.id,type});window.focus();
	};
	const onReady=event=>{if(valid(event))ready=true;};
	const onClose=event=>{if(valid(event))window.close();};
	const onReply=(event,result)=>{
		if(!valid(event)||!pending||result?.id!==pending.id||typeof result.accept!=='boolean')return;
		const action=pending;pending=null;
		if(!result.accept)return;
		if(action.type==='navigate'){ready=false;void window.loadURL(action.url);}
		else{approved=true;window.destroy();if(action.type==='quit')onQuit();}
	};
	window.on('close',event=>{if(approved)return;event.preventDefault();request('close');});
	window.webContents.on('render-process-gone',()=>{ready=false;pending=null;});
	ipcMain.on('badge-editor-ready',onReady);ipcMain.on('badge-editor-close',onClose);ipcMain.on('badge-editor-reply',onReply);
	window.once('closed',()=>{ipcMain.off('badge-editor-ready',onReady);ipcMain.off('badge-editor-close',onClose);ipcMain.off('badge-editor-reply',onReply);});
	return {navigate:url=>request('navigate',url),quit:()=>request('quit')};
}
module.exports={manageBadgeWindow};
