
import mongoose, {model} from 'mongoose';

const urlschema = new mongoose.Schema({
    shortId: 
    {
        type: String, 
        required: true,
        unique: true
    },
    redirectURL: {
        type: String, 
        required: true,
    },
    visithistory: [{ timestamp : Number}]
},
{timestamps: true}
);
const url = model('Url', urlschema);
export default url;
