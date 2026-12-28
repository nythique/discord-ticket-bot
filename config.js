
require('dotenv').config();

function required(name) {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Configuration manquante : ${name}`);
    }
    return value;
}

module.exports = {
    token: required('TOKEN'),
    panelImage: process.env.PANEL_IMAGE || 'IMAGE DU PANEL',
    commands: process.env.PANEL_COMMAND || 'DECLANCHEUR DU PANEL',
    statuts: process.env.BOT_STATUS || 'Support',
    plannig: process.env.STAFF_SCHEDULE || 'Programme non configure',
};