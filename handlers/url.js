// const {shortid} = require('shortid');
import shortid from 'shortid';
// const url = require('./models/url.js');
import url from '../models/url.js';

async function generateNewShprtURL(req, res) {
    const body = req.body;
    if(!body||!body.fullUrl) {
        return res.status(400).json({error: 'fullUrl is required'});
    }
    const shortId = shortid();
    await url.create({
        shortId:shortId,
        redirectURL: body.fullUrl,
        visithistory: []
    });
    return res.status(200).json({id: shortId});
}

export {generateNewShprtURL};