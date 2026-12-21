// Voice availability is determined by the device, independently of Thai politeness style.
db.audioRate=Number(db.audioRate)===1?1:.76;
function thaiVoices(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^th(?:[-_]|$)/i.test(v.lang))}
function preferredThaiVoice(){const voices=thaiVoices();return voices.find(v=>v.voiceURI===db.audioVoice)||voices.find(v=>v.default)||voices[0]}
function playbackRate(){return db.audioRate===1?1:.76}
function audioSettings(){
 const dlg=$('#audioDialog');dialogAudioContent();if(!dlg.open)dlg.showModal()
}
function dialogAudioContent(){
 const dlg=$('#audioDialog'), voices=thaiVoices();
 $('#audioControls').innerHTML='<label class="audio-label" for="audioVoice">Giọng đọc tiếng Thái</label><select id="audioVoice" onchange="db.audioVoice=this.value;save()"><option value="">Tự chọn giọng có sẵn</option>'+voices.map(v=>'<option value="'+esc(v.voiceURI)+'">'+esc(v.name)+' · '+esc(v.lang)+'</option>').join('')+'</select><p class="muted">'+(voices.length?'Chọn giọng có sẵn trên thiết bị. Cách nói Nam/Nữ trong bài vẫn giữ riêng.':'Chưa tìm thấy giọng đọc tiếng Thái trên thiết bị. Các bài vẫn có thể nghe qua Google Dịch khi cần.')+'</p><b>Tốc độ đọc</b><div class="audio-rates" role="group" aria-label="Tốc độ đọc"><button class="'+(playbackRate()<1?'on':'')+'" aria-pressed="'+(playbackRate()<1)+'" onclick="setAudioRate(.76)">Chậm · 0,76×</button><button class="'+(playbackRate()===1?'on':'')+'" aria-pressed="'+(playbackRate()===1)+'" onclick="setAudioRate(1)">Tự nhiên · 1×</button></div><div class="row"><button class="primary" onclick="say(\'สวัสดี\',this)">'+icon(5)+' Nghe thử</button><button class="on" onclick="audioDialog.close()">Xong</button></div>';
 $('#audioVoice').value=voices.some(v=>v.voiceURI===db.audioVoice)?db.audioVoice:'';
}
function setAudioRate(rate){db.audioRate=rate;save();window.speechSynthesis?.cancel();dialogAudioContent()}
window.speechSynthesis?.addEventListener('voiceschanged',()=>{if($('#audioDialog')?.open)dialogAudioContent()});
