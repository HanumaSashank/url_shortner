import express from 'express';
import {urlroute} from './routes/urlroute.js';
import connect from './connect.js';
import url from './models/url.js';

const app = express();
const PORT = 3000;

connect('mongodb://127.0.0.1:27017/short-url').then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Failed to connect to MongoDB', err);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// for url shortner
app.use('/url',urlroute);

app.get('/:shortid', async (req, res) => {
  const id = req.params.shortid;
  const entry= await url.findOneAndUpdate({shortId:id},
    {$push: {visithistory: {timestamp: Date.now()}}});
    
  console.log(entry);
  if(entry) {
    return res.redirect(entry.redirectURL);
  } else {
    return res.status(404).json({error: 'No URL found'});
  }
});

app.get('/analyze/:shortid', async (req, res) => {
  const id = req.params.shortid;
  const entry= await url.findOne({shortId:id});
  let count=entry.visithistory.length;
  if(entry) {
    return res.status(200).json({visits: count, visitHistory: entry.visithistory});
  } else {
    return res.status(404).json({error: 'No URL found'});
  }
});
//xswxdw

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});