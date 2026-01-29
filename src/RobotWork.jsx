import React, { useState } from "react";
import { MdOutlineSettingsVoice } from "react-icons/md";
import { GiSpeaker } from "react-icons/gi";
import { RiStopLargeLine } from "react-icons/ri";
import { useSpeechSynthesis } from "react-speech-kit";

function RobotWork() {
  const [value, setValue] = useState("");
  const [voiceIndex, setVoiceIndex] = useState(null); 
  const { speak, voices } = useSpeechSynthesis();
  const [rate, setRate] = useState(1);
  
  const stop = () => {
    window.speechSynthesis.cancel();
  };

  return (
    <>
      <div className="bg-[#F7F4EA] min-h-screen flex justify-center p-4 sm:p-8">
        <div className="bg-white w-full max-w-2xl rounded p-4 sm:p-6">
          <div className="text-center">
            <h1 className="text-xl sm:text-2xl font-bold">Text-To-Speech</h1>
            <p className="text-sm sm:text-base text-gray-500 font-semibold">
              Type your text and listen to it spoken aloud
            </p>
          </div>

          <div className="mt-4">
            <label className="flex items-center gap-2 font-semibold p-1">
              Enter Your Text
            </label>
            <textarea
              rows={5}
              onChange={(e) => setValue(e.target.value)}
              value={value}
              placeholder="Type Here..."
              className="w-full border border-gray-300 mt-1 rounded p-1 outline-none"
            />
          </div>

          <div className="mt-2">
            <label className="font-semibold p-1 flex items-center gap-2 ">
              Voice
              <MdOutlineSettingsVoice size={18} />
            </label>
            <select
              className="w-full border border-gray-300 h-10 mt-1 rounded p-1 outline-none"
              onChange={(e) => setVoiceIndex(e.target.value)}
              value={voiceIndex || ""}
            >
              <option value="" disabled>
                Select a voice
              </option>
              {voices.map((voice, i) => (
                <option key={i} value={i}>
                  {voice.name} ({voice.lang})
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label className="font-semibold p-1">Speed: 1.0x</label>
            <input 
              onChange={(e)=>setRate(e.target.value)}
              type="range"
              min="0.5"
              max="1.5"
              step="0.5"
              className="w-full"
            />
            <div className="flex justify-between text-sm mt-1">
              <span>Slow (0.5x)</span>
              <span>Normal (1x)</span>
              <span>Fast (1.5x)</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() =>
                speak({
                  text: value,
                  voice: voices[voiceIndex], 
                  rate: rate,
                })
              }
              className="flex items-center justify-center gap-2 w-full sm:w-[300px] 
            bg-[#3396D3] text-white rounded-md h-10 hover:bg-[#2781b8]"
            >
              <GiSpeaker size={18} /> Speak
            </button>
            <button
              onClick={stop}
              className="flex items-center justify-center gap-2 w-full sm:w-[150px]
             bg-red-500 text-white rounded-md h-10 hover:bg-red-600"
            >
              <RiStopLargeLine size={18} /> Stop
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default RobotWork;
