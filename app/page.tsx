'use client';

import { useState } from 'react';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import '@livekit/components-styles';


export default function VideoCallPage() {
  const [token, setToken] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch(`/api/get-participant-token?room=${room}&username=${name}`);
      const data = await resp.json();
      if (data.token) {
        setToken(data.token);
      } else {
        alert("Lỗi: " + data.error);
      }
    } catch (e) {
      console.error("Lỗi kết nối:", e);
    }
  };

  if (!token) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-slate-950 text-white p-4">
        <form onSubmit={handleJoin} className="bg-slate-900 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-800">
          <h1 className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            LiveKit Video Call
          </h1>
          <div className="space-y-5">
            <input 
              type="text" placeholder="Tên của bạn..." required
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:ring-2 focus:ring-blue-500 text-white"
              onChange={(e) => setName(e.target.value)}
            />
            <input 
              type="text" placeholder="Mã phòng..." required
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:ring-2 focus:ring-blue-500 text-white"
              onChange={(e) => setRoom(e.target.value)}
            />
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-900/20">
              Vào phòng họp
            </button>
          </div>
        </form>
      </main>
    );
  }

  return (
    <div className="h-screen bg-black" data-lk-theme="default">
      <LiveKitRoom
        video={true} // Tự động hỏi quyền Camera
        audio={true} // Tự động hỏi quyền Mic
        token={token}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
        onDisconnected={() => setToken(null)}
      >
        <VideoConference />
      </LiveKitRoom>
    </div>
  );
}