import ChatWidget from "./components/ChatWidget";

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Your website content */}
      <div className="h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          What are you waiting for? <br />
          Get in touch with us now.
        </h1>
      </div>

      <ChatWidget />
    </div>
  );
}
