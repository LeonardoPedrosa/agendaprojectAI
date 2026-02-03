export function AgendaChat() {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 border border-slate-300 rounded-xl bg-white">
      
      {/* Header */}
      <h2 className="text-2xl font-semibold mb-4 text-center text-slate-300">
        Agenda Chat
      </h2>

      {/* Chat container */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 p-4 rounded-xl h-72 overflow-y-auto space-y-3">

        {/* User message */}
        <div className="flex justify-end">
          <div className="max-w-xs bg-blue-600 text-white px-4 py-2 rounded-lg rounded-br-none text-sm">
            Hello, can you help me schedule a meeting?
          </div>
        </div>

        {/* Bot message */}
        <div className="flex justify-start">
          <div className="max-w-xs bg-slate-700 text-slate-100 px-4 py-2 rounded-lg rounded-bl-none text-sm">
            Sure! What date and time would you like to set the meeting for?
          </div>
        </div>

      </div>

      {/* Input */}
      <div className="mt-4 flex items-center gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          className="
            flex-grow
            rounded-lg
            border border-slate-300
            px-4 py-2
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500/40
          "
        />
        <button
          className="
            px-4 py-2
            rounded-lg
            bg-blue-600
            text-white
            hover:bg-blue-700
            transition
          "
        >
          Send
        </button>
      </div>
    </div>
  )
}
