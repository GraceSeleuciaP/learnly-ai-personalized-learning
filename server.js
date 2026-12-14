require("dotenv").config();
const express=require("express"), mongoose=require("mongoose"), path=require("path");
const app=express(), PORT=process.env.PORT||3000;
app.use(express.json({limit:"1mb"})); app.use(express.static(path.join(__dirname,"public")));
let dbConnected=false;
if(process.env.MONGODB_URI) mongoose.connect(process.env.MONGODB_URI).then(()=>{dbConnected=true;console.log("MongoDB connected");}).catch(e=>console.error("MongoDB:",e.message));
const StudyPlan=mongoose.models.StudyPlan||mongoose.model("StudyPlan",new mongoose.Schema({subject:String,level:String,goal:String,minutesPerDay:Number,createdAt:{type:Date,default:Date.now}}));
function makePlan({subject,level,goal,minutesPerDay}) {
 const tasks=[
 ["Build your foundation",`Learn the basic ideas and vocabulary of ${subject}.`],
 ["Understand key concepts",`Choose two or three important concepts in ${subject} and write simple notes.`],
 ["Learn by example",`Work through a practical example related to ${subject}.`],
 ["Practise actively",`Solve beginner-friendly exercises about ${subject}.`],
 ["Review and strengthen","Revisit difficult areas and explain them in your own words."],
 ["Apply what you learned",`Complete a small activity using ${subject}.`],
 ["Reflect and self-check",`Review your progress towards: ${goal}`]];
 return tasks.map((t,i)=>({day:i+1,title:t[0],detail:t[1],activity:i===6?"Take a short self-test and list topics to revisit.":`Study for ${minutesPerDay} minutes at your ${level.toLowerCase()} level.`,duration:`${minutesPerDay} min`}));
}
app.get("/api/status",(_,res)=>res.json({server:"running",database:dbConnected?"connected":"not configured",ai:process.env.HUGGINGFACE_API_TOKEN?"configured":"not configured"}));
app.post("/api/plan",async(req,res)=>{
 const {subject,level,goal,minutesPerDay}=req.body||{},minutes=Number(minutesPerDay);
 if(!subject?.trim()||!["Beginner","Intermediate","Advanced"].includes(level)||!goal?.trim()||!Number.isFinite(minutes)||minutes<5||minutes>480)return res.status(400).json({error:"Enter a subject, level, goal and 5–480 minutes per day."});
 const plan=makePlan({subject:subject.trim(),level,goal:goal.trim(),minutesPerDay:minutes});let saved=false;
 if(dbConnected)try{await StudyPlan.create({subject:subject.trim(),level,goal:goal.trim(),minutesPerDay:minutes});saved=true;}catch(e){console.error(e.message);}
 res.json({plan,message:saved?"Plan generated and saved.":"Plan generated. Configure MongoDB to save plans."});
});
async function askHuggingFace(message){
 const token=process.env.HUGGINGFACE_API_TOKEN;if(!token)return null;
 const model=process.env.HUGGINGFACE_MODEL||"Qwen/Qwen2.5-7B-Instruct";
 const r=await fetch("https://router.huggingface.co/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({model,messages:[{role:"system",content:"You are Learnly, a kind educational tutor. Explain clearly in simple language, use steps and examples when useful, and encourage independent learning."},{role:"user",content:message}],max_tokens:350,temperature:0.6})});
 const data=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error("Hugging Face request failed. Check token, model access and provider limits.");
 const answer=data?.choices?.[0]?.message?.content;if(!answer)throw new Error("AI service returned an empty response.");return answer;
}
function demoTutor(q){q=q.toLowerCase();if(q.includes("revision")||q.includes("remember"))return "Try active recall: close your notes and write down what you remember. Compare with your notes and revisit gaps tomorrow.";if(q.includes("motivat")||q.includes("tired"))return "Start with 10 focused minutes and one small task. Small progress counts!";if(q.includes("math")||q.includes("problem"))return "Break the problem into steps: list what is given, identify what you need, choose a method, solve, and check.";return "I'm in demo mode because no Hugging Face token is configured. Add your token using docs/AI_SETUP_GUIDE.md to activate live AI tutoring. Meanwhile, split your question into smaller parts and practise one concept at a time.";}
app.post("/api/chat",async(req,res)=>{
 const message=String(req.body?.message||"").trim();if(!message)return res.status(400).json({error:"Type a question."});if(message.length>1500)return res.status(400).json({error:"Keep your question under 1,500 characters."});
 try{const answer=await askHuggingFace(message);if(answer)return res.json({answer,mode:"huggingface"});return res.json({answer:demoTutor(message),mode:"demo"});}
 catch(e){console.error(e.message);return res.status(502).json({error:"AI service unavailable. Check your token, model access and internet connection."});}
});
app.listen(PORT,()=>console.log(`Learnly running at http://localhost:${PORT}`));
