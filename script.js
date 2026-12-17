// Grade 10 CRE - Firebase Cloud - Teacher Only Marking
// Repo: Grade-10-CRE-Exam - Set by Precious Ndegwa
const FIREBASE_URL = "https://grade-10-cre-exam-default-rtdb.firebaseio.com";

const mcqQuestions = [
  { q: "1. In Genesis 1, the phrase 'Let us make man in our image' is best understood by scholars as pointing to:", opts: ["God talking to angels because they helped in creation", "The plurality within God / Trinity and God's relational nature", "God talking to Adam before he was created", "A mistake by the writer of Genesis"], ans: 1 },
  { q: "2. A Grade 10 student argues: 'If God is good, why did He allow Adam and Eve to sin?' The BEST theological response is:", opts: ["God did not know they would sin", "God gave them free will, and love without choice is not true love", "God wanted them to fail so He could punish them", "The serpent was stronger than God"], ans: 1 },
  { q: "3. In Genesis 3:15, God says the seed of the woman will crush the serpent's head. Christians interpret this as:", opts: ["A promise about Eve's children fighting snakes", "The first promise of a Saviour / Protoevangelium - Jesus defeating Satan", "A curse that women will fear snakes", "A rule that humans must kill all snakes"], ans: 1 },
  { q: "4. Noah found favour with God, yet he later became drunk. This teaches that:", opts: ["God's chosen people never sin", "Even righteous people are still sinners who need grace", "Noah was not actually righteous", "Drinking is allowed for all Christians"], ans: 1 },
  { q: "5. God told Abraham to sacrifice Isaac (Genesis 22). The MAIN purpose of this test was to:", opts: ["To see if Abraham loved Isaac more than God", "To prove God is cruel", "To test Abraham's faith and obedience, and foreshadow God's own sacrifice of His Son", "To make Abraham famous in Canaan"], ans: 2 },
  { q: "6. Joseph forgave his brothers who sold him into slavery. His statement 'You meant evil, but God meant it for good' (Gen 50:20) shows:", opts: ["God causes evil so good can come", "God can use even human evil for His good purpose without being the author of evil", "Joseph was lying to make them feel better", "Selling brothers is not a sin if good comes from it"], ans: 1 },
  { q: "7. When Moses said 'I am slow of speech' (Exodus 4:10), God responded by giving him Aaron. This shows:", opts: ["God only uses perfect, confident people", "God provides help for our weaknesses when He calls us", "Moses should not have been chosen", "Aaron was more important than Moses"], ans: 1 },
  { q: "8. The Passover lamb in Exodus 12 is significant for Christians because:", opts: ["It was just a Jewish festival with no meaning today", "It foreshadows Jesus as the Lamb of God whose blood saves from death/judgement", "It teaches Christians must still kill lambs every year", "It was only about eating meat"], ans: 1 },
  { q: "9. The FIRST commandment 'You shall have no other gods before me' is broken today when a Christian:", opts: ["Only prays on Sunday", "Puts money, phone, fame or a relationship above God", "Forgets to go to church once", "Wears a cross necklace"], ans: 1 },
  { q: "10. In 1 Samuel 8, Israel's demand for a king was a rejection of God because:", opts: ["Kings are always evil", "They wanted a human king to replace God as their true King and fight their battles", "Samuel was a bad leader", "Other nations had better kings"], ans: 1 },
  { q: "11. David is called 'a man after God's own heart' even though he committed adultery and murder. This is because:", opts: ["God ignores sin when you are famous", "David genuinely repented (Psalm 51) and turned back to God", "David's sins were not serious", "God had already forgiven him before he sinned"], ans: 1 },
  { q: "12. On Mount Carmel (1 Kings 18), Elijah poured water on the sacrifice THREE times. The reason was:", opts: ["He made a mistake", "To prove it was not a trick - only God could burn a soaked sacrifice, showing Yahweh is the true God", "To waste water", "Because Baal liked water"], ans: 1 },
  { q: "13. The prophet Amos condemned Israel for 'selling the righteous for silver' (Amos 2:6). This is MOST similar to which sin in Kenya today?", opts: ["Listening to loud music", "Corruption and bribery in courts and offices - justice sold to the rich", "Wearing short clothes", "Not attending church"], ans: 1 },
  { q: "14. Jeremiah is called the 'weeping prophet' because:", opts: ["He cried all the time for no reason", "He wept over Judah's sin and coming judgement, yet kept preaching God's message faithfully", "He was afraid of people", "He lost his family"], ans: 1 },
  { q: "15. In Luke 1, Mary asked 'How will this be?' but Zechariah asked 'How can I be sure?' Mary was praised and Zechariah was silenced. The difference was:", opts: ["Mary was younger", "Mary asked in faith seeking understanding, Zechariah asked in doubt demanding proof", "God favours women over men", "Zechariah was a priest, Mary was not"], ans: 1 },
  { q: "16. Jesus turning water into wine at Cana (John 2) is BEST understood as:", opts: ["Jesus encouraging drinking", "A sign revealing His glory and power to transform - bringing joy and new life", "A magic trick to impress guests", "Proof that weddings are more important than preaching"], ans: 1 },
  { q: "17. In the Parable of the Good Samaritan, the priest and Levite passed by because of religious rules about purity. Jesus' point is:", opts: ["Priests are bad people", "True neighbourliness is shown by merciful action, not by religious position or rules", "Samaritans are better than Jews", "We should not follow religious rules"], ans: 1 },
  { q: "18. Judas betrayed Jesus for 30 pieces of silver. Peter denied Jesus three times. The KEY difference between them is:", opts: ["Peter's sin was smaller", "Peter repented and returned to Jesus, Judas despaired and did not seek forgiveness", "Judas was not a real disciple", "Jesus loved Peter more"], ans: 1 },
  { q: "19. On the cross, Jesus cried 'My God, my God, why have you forsaken me?' (Mark 15:34). This shows:", opts: ["Jesus lost faith and stopped being God", "Jesus took the full weight of human sin and separation from God on our behalf", "God had abandoned Jesus forever", "Jesus was confused"], ans: 1 },
  { q: "20. At Pentecost (Acts 2), the disciples spoke in other tongues. The MAIN purpose was:", opts: ["To show they were better than others", "To empower them to preach the Gospel to all nations and reverse the confusion of Babel", "To entertain the crowd", "To prove they could speak many languages for business"], ans: 1 },
];
const writtenQuestions = [
  { q: "21. Explain FOUR ways in which human beings are created in the image of God (Imago Dei). (6 marks)" },
  { q: "22. Describe the fall of human beings in Genesis 3 and state THREE consequences of sin. (6 marks)" },
  { q: "23. Explain FOUR promises God made to Abraham in Genesis 12:1-3. (6 marks)" },
  { q: "24. Describe how Moses was called by God in Exodus 3. What FOUR lessons do Christians learn from this call? (6 marks)" },
  { q: "25. Explain FOUR reasons why the Israelites demanded a king in 1 Samuel 8. (6 marks)" },
  { q: "26. State SIX roles of prophets in the Old Testament. (6 marks)" },
  { q: "27. Describe the Annunciation (Luke 1:26-38) and explain THREE lessons Christians learn from Mary's response. (6 marks)" },
  { q: "28. Explain FOUR teachings from the Sermon on the Mount (Matthew 5-7) that guide Christian living today. (6 marks)" },
  { q: "29. Describe the events of the Last Supper and explain its significance to Christians today. (6 marks)" },
  { q: "30. Explain SIX ways Christians can show love for their neighbours in Kenya today. (6 marks)" },
];
function loadExam(){
  document.getElementById("mcq").innerHTML = mcqQuestions.map((item,i)=>`<div class="q"><p>${item.q}</p>${item.opts.map((o,j)=>`<label><input type="radio" name="mcq${i}" value="${j}"> ${String.fromCharCode(65+j)}. ${o}</label>`).join("")}</div>`).join("");
  document.getElementById("written").innerHTML = writtenQuestions.map((item,i)=>`<div class="q"><p>${item.q}</p><textarea id="w${i}" placeholder="Write your answer here..."></textarea></div>`).join("");
}
let savedAnswers={mcq:[],written:[]}; let timeLeft=90*60; let timerStarted=false; let examSubmitted=false; let mySubmissionId=null;
function startTimer(){ if(timerStarted) return; timerStarted=true; let el=document.getElementById("timer"); let iv=setInterval(()=>{ if(examSubmitted){clearInterval(iv);return;} timeLeft--; let h=Math.floor(timeLeft/3600); let m=Math.floor((timeLeft%3600)/60); let s=timeLeft%60; el.innerHTML=`⏰ Time Left: ${h}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`; if(timeLeft<=0){clearInterval(iv); alert("TIME UP! Submitting..."); autoSubmit();} },1000); }
function saveAnswers(){ savedAnswers.mcq=mcqQuestions.map((_,i)=>{let s=document.querySelector(`input[name="mcq${i}"]:checked`); return s?Number(s.value):-1;}); savedAnswers.written=writtenQuestions.map((_,i)=>document.getElementById("w"+i).value); }
function lockExam(){ document.querySelectorAll("input, textarea").forEach(e=>e.disabled=true); document.querySelector("button").style.display="none"; }
function getMcqScore(){ let sc=0; mcqQuestions.forEach((it,i)=>{if(savedAnswers.mcq[i]===it.ans) sc+=2;}); return sc; }
async function sendToCloud(){
  let payload={ name:document.getElementById("sName").value, adm:document.getElementById("sAdm").value, school:document.getElementById("sSchool").value, grade:document.getElementById("sGrade").value, sectionA:getMcqScore(), mcq:savedAnswers.mcq, written:savedAnswers.written, time:new Date().toISOString(), status:"waiting", sectionB:0, total:0, comment:"" };
  try{ let res = await fetch(FIREBASE_URL + "/results.json", {method:"POST", body:JSON.stringify(payload)}); let data = await res.json(); mySubmissionId = data.name; localStorage.setItem("cre_submission_id", mySubmissionId); }catch(e){}
}
function showWaiting(){
  let name=document.getElementById("sName").value; let mcqScore=getMcqScore();
  document.getElementById("result").style.display="block";
  document.getElementById("result").innerHTML=`<h2>✅ Submitted! Sent to Teacher ✅</h2><p><b>${name}</b> | Section A: <b>${mcqScore} / 40</b></p><p>Section B: <b>Waiting for Teacher to mark ⏳</b><br>Your answers have been sent to Teacher. Keep this page open. Your Total will appear here automatically when Teacher releases it.</p><div id="releasedBox" style="display:none;"></div>`;
  document.getElementById("teacherMark").style.display="none";
  window.scrollTo({top:document.getElementById("result").offsetTop,behavior:"smooth"});
  setInterval(async ()=>{
    if(!mySubmissionId) return;
    try{ let res = await fetch(FIREBASE_URL + "/results/" + mySubmissionId + ".json"); let d = await res.json(); if(d && d.status==="released"){ document.getElementById("releasedBox").style.display="block"; document.getElementById("releasedBox").innerHTML=`<hr><h2>🏆 YOUR RESULT IS OUT!</h2><h3>Section A: ${d.sectionA} / 40</h3><h3>Section B: ${d.sectionB} / 60 (Marked by Teacher)</h3><h3>TOTAL: ${d.total} / 100</h3><p><b>Teacher Comment:</b><br>${d.comment||"Well done!"}</p><button onclick="window.print()" style="background:#16a34a;">🖨️ Print Result</button>`; } }catch(e){}
  }, 10000);
}
async function submitExam(){ let n=document.getElementById("sName").value.trim(); if(!n){alert("Enter Full Name first.");return;} if(!confirm("Submit? You cannot change answers after.")) return; examSubmitted=true; saveAnswers(); lockExam(); document.getElementById("result").style.display="block"; document.getElementById("result").innerHTML="<p>⏳ Sending to Teacher... Don't close...</p>"; await sendToCloud(); showWaiting(); }
async function autoSubmit(){ if(examSubmitted) return; examSubmitted=true; let el=document.getElementById("sName"); if(!el.value.trim()) el.value="Student - No Name"; saveAnswers(); lockExam(); await sendToCloud(); showWaiting(); }
loadExam();
document.getElementById("sName").addEventListener("focus",startTimer);
document.getElementById("sName").addEventListener("input",startTimer);
