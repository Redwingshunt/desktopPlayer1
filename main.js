console.log("hey");

const path = require('path');
const {app, BrowserWindow} = require('electron');
function createMainWindow(){
const mainWindow  = new BrowserWindow({
    title : 'Image Resizer',
    width : 500,
    height : 500


});
mainWindow.loadFile(path.join(__dirname, './rendered/index.html'));

}
app.whenReady().then(()=>
    {
        createMainWindow();
    });
