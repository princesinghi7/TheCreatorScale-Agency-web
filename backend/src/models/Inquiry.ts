import {Schema,model} from "mongoose";
export const Inquiry=model("Inquiry",new Schema({type:String,email:String,data:Object,emailed:{type:Boolean,default:false},status:{type:String,default:"new"}},{timestamps:true}));
