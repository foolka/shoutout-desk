const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('badgeHost',{
	ready:()=>ipcRenderer.send('badge-editor-ready'),
	close:()=>ipcRenderer.send('badge-editor-close'),
	onAction:callback=>ipcRenderer.on('badge-editor-action',(_event,action)=>callback(action)),
	reply:(id,accept)=>ipcRenderer.send('badge-editor-reply',{id,accept})
});
