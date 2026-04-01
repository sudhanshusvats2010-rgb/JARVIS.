// --- HACKER TERMINAL ROOT LOGIC --- //

const bootScreen = document.getElementById('boot-screen');
const hudContainer = document.getElementById('hud-container');
const bootLog = document.getElementById('boot-log');
const accessMsg = document.getElementById('access-msg');

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const btnSend = document.getElementById('send-btn');
const btnVoice = document.getElementById('voice-btn');
const skullArt = document.getElementById('skull-art');
const coreStatus = document.getElementById('core-status');
const cursor = document.querySelector('.blinking-cursor');

// Hide cursor when typing, show when empty
userInput.addEventListener('input', () => {
    cursor.style.display = userInput.value.length > 0 ? 'none' : 'inline';
});

// -- Aggressive Boot Sequence --
const bootSequence = [
  "Mounting /dev/sda1... OK",
  "Checking filesystem... CLEAN",
  "Loading malicious kernel drivers... LOADED",
  "Initializing payload handler... READY",
  "Bypassing Subnet Firewall... [####################] 100%",
  "Cracking WPA3 Handshake... SUCCESS",
  "Establishing reverse connection to target server...",
  "Root Privileges... ACQUIRED."
];

window.addEventListener('load', () => {
  let delay = 100;
  
  bootSequence.forEach((text, index) => {
    setTimeout(() => {
      const p = document.createElement('div');
      p.innerText = `root@kali:~# ${text}`;
      bootLog.appendChild(p);
      window.scrollTo(0, document.body.scrollHeight);
      
      if (index === bootSequence.length - 1) {
        setTimeout(() => {
            accessMsg.classList.remove('hidden');
            setTimeout(initHUD, 1500);
        }, 500);
      }
    }, delay);
    delay += Math.random() * 200 + 100; // FAST typing speed
  });
});

function initHUD() {
  bootScreen.classList.add('hidden');
  setTimeout(() => {
    bootScreen.style.display = 'none';
    hudContainer.classList.remove('hidden');
    startSimulatedData();
  }, 500);
}

// -- Simulated Hacker Data --
function startSimulatedData() {
  // Hex Dump Stream
  const dataStream = document.getElementById('data-stream');
  setInterval(() => {
    if(window.innerWidth > 900) {
      const p = document.createElement('p');
      let hexBlocks = [];
      for(let i=0; i<8; i++) {
          hexBlocks.push(Math.floor(Math.random()*256).toString(16).padStart(2, '0').toUpperCase());
      }
      const charBlock = hexBlocks.map(h => {
          let code = parseInt(h, 16);
          return (code > 32 && code < 126) ? String.fromCharCode(code) : '.';
      }).join('');
      
      p.innerText = `0x${Math.floor(Math.random()*16777215).toString(16).padStart(8,"0").toUpperCase()}  ${hexBlocks.join(' ')}  |${charBlock}|`;
      dataStream.appendChild(p);
      
      if (dataStream.childElementCount > 25) {
        dataStream.removeChild(dataStream.firstChild);
      }
    }
  }, 50); // VERY FAST

  // Traceroute logger
  const tracerouteLog = document.getElementById('traceroute-log');
  let hop = 1;
  setInterval(() => {
    if(window.innerWidth > 900) {
        let ip = `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
        let ms = Math.floor(Math.random()*100) + 1;
        const div = document.createElement('div');
        div.innerText = `${hop}  ${ip}  ${ms}ms`;
        tracerouteLog.appendChild(div);
        if (tracerouteLog.childElementCount > 10) {
            tracerouteLog.removeChild(tracerouteLog.firstChild);
        }
        hop++;
    }
  }, 1000);
}

// -- Speech Recognition (Audio Injection) --
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const synth = window.speechSynthesis;
let recognition = null;
let isListening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';

  recognition.onstart = () => {
    isListening = true;
    btnVoice.classList.add("listening");
    coreStatus.innerText = "RECORDING PAYLOAD...";
    skullArt.style.color = "var(--danger)";
    skullArt.style.textShadow = "0 0 10px var(--danger)";
  };

  recognition.onend = () => {
    isListening = false;
    btnVoice.classList.remove("listening");
    coreStatus.innerText = "GHOST_NODE CONNECTED";
    skullArt.style.color = "";
    skullArt.style.textShadow = "";
  };

  recognition.onresult = (event) => {
    userInput.value = event.results[0][0].transcript;
    cursor.style.display = 'none';
    sendMessage();
  };
  
  recognition.onerror = () => {
    appendLog("sys", `[!] AUDIO_INJECTION FAILED.`);
  };
}

// -- Executing payload --
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

btnVoice.addEventListener("click", () => {
  if (isListening) recognition.stop();
  else if (recognition) recognition.start();
});

function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;

  appendLog("user", msg);
  userInput.value = "";
  cursor.style.display = 'inline';
  
  coreStatus.innerText = "EXECUTING SCRIPT...";

  setTimeout(() => {
    const reply = hackerScript(msg);
    speak(reply);
    appendLog("ai", reply, true);
    coreStatus.innerText = "GHOST_NODE CONNECTED";
  }, 500 + Math.random() * 800);
}

function appendLog(type, text, typing = false) {
  const div = document.createElement("div");
  div.classList.add("log-entry");
  
  let prefix = ""; let typeClass = "";
  
  if (type === "user") { prefix = "root@kali:~#"; typeClass = "user-log"; }
  else if (type === "ai") { prefix = "[SERVER]:"; typeClass = "ai-log"; }
  else { prefix = "[LOCAL_SYS]:"; typeClass = "sys-log"; }
  
  div.classList.add(typeClass);
  div.innerHTML = `<span class="log-prefix">${prefix}</span> <span class="log-text"></span>`;
  chatBox.appendChild(div);
  
  const textSpan = div.querySelector('.log-text');
  
  if (typing) {
    typeWriter(textSpan, text, 0);
  } else {
    textSpan.innerText = text;
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function typeWriter(element, text, index) {
  if (index === 0) chatBox.scrollTop = chatBox.scrollHeight;
  if (index < text.length) {
    element.innerHTML += text.charAt(index);
    index++;
    setTimeout(() => typeWriter(element, text, index), 5); // very fast raw print
  } else {
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

// -- Dark AI Logic --
function hackerScript(msg) {
  const m = msg.toLowerCase();
  
  if (m.includes("hello") || m.includes("hi")) return "Access logged. Connection encrypted. Input command.";
  if (m.includes("status")) return "All ports scanning. Firewall bypassed. Root access secured.";
  if (m.includes("who are you")) return "I am the ghost in the machine.";
  if (m.includes("time") || m.includes("date")) return `System timestamp: ${new Date().toISOString()}`;
  if (m.includes("google")) {
    window.open("https://google.com", "_blank");
    return "Executing search script... Tunnel bypassed.";
  }
  if (m.includes("hack")) return "Initializing brute force attack... [SUCCESS] Database dumped.";
  if (m.includes("clear")) return "Wiping trace logs. Identity masked.";

  const fallbacks = [
    "Command rejected by server. Attempting exploit...",
    "Syntax error. Check your payload.",
    "Bypassing security node... Timeout.",
    "Access Denied. Injecting sql_payload.sh..."
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// -- Minimal TTS --
function speak(text) {
  if (!synth) return;
  if (synth.speaking) synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.pitch = 0.5; // very deep and distorted
  utterance.rate = 1.3;  // robotic fast
  synth.speak(utterance);
}