
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Film, Clapperboard, Mic, Download,
  WandSparkles, Play, Sparkles, ArrowRight
} from "lucide-react";
import "./style.css";

function App() {
  const [script, setScript] = useState("");
  const [scenes, setScenes] = useState([]);
  const [active, setActive] = useState("Script Studio");
  const [studioStarted, setStudioStarted] = useState(false);

  function createScenes() {
    const parts = script.split(/(?<=[.!?।])\s+/).filter(x => x.trim());
    setScenes(parts.map((text, i) => ({
      id: i + 1,
      text,
      title: `Scene ${i + 1}`
    })));
    setActive("Storyboard");
  }

  const nav = [
    { name: "Script Studio", icon: Clapperboard },
    { name: "Storyboard", icon: Film },
    { name: "Video Generation", icon: Play },
    { name: "Voice & Audio", icon: Mic },
    { name: "Render & Export", icon: Download }
  ];

  return (
    <div className="app">
      {studioStarted && (
        <aside className="sidebar">
          <div className="brand">
            <span className="brand-icon"><Film /></span>
            <div><b>FilmForge</b><small>AI STUDIO</small></div>
          </div>
          <div className="workspace">WORKSPACE <span>01</span></div>
          {nav.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.name}
                className={active === item.name ? "nav active" : "nav"}
                onClick={() => setActive(item.name)}>
                <Icon size={18} />{item.name}
              </button>
            );
          })}
          <div className="sidebar-bottom">
            YOUR CREATIVE JOURNEY<br /><b>Starts here.</b>
          </div>
        </aside>
      )}

      <main>
        <header>
          <div className="mobile-brand"><Film /> FilmForge AI</div>
          <span className="studio-label">
            {studioStarted ? "CREATIVE WORKSPACE" : "YOUR AI FILMMAKING PLATFORM"}
          </span>
          <div className="profile">FF</div>
        </header>

        {!studioStarted ? (
          <section className="content" style={{ maxWidth: 950, margin: "auto", paddingTop: 65 }}>
            <div className="eyebrow">
              <Sparkles size={15} /> WELCOME TO FILMFORGE AI
            </div>

            <h1 style={{ fontSize: "clamp(42px, 8vw, 76px)", lineHeight: 1.1 }}>
              Ideas into <span>cinema.</span>
            </h1>

            <p className="subtitle" style={{ fontSize: 18, maxWidth: 580 }}>
              Your filmmaking journey starts here. Turn your imagination
              into stories, storyboards and cinematic experiences.
            </p>

            <button className="primary"
              style={{ marginTop: 28, padding: "16px 26px", fontSize: 16 }}
              onClick={() => setStudioStarted(true)}>
              <Sparkles size={19} /> Start Creating <ArrowRight size={18} />
            </button>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
              gap: 14,
              marginTop: 65
            }}>
              {[
                ["01", "Script Studio", "Build your story"],
                ["02", "Storyboard", "Organise your scenes"],
                ["03", "Video Creation", "Develop your visuals"],
                ["04", "Voice & Audio", "Plan your sound"]
              ].map(item => (
                <div key={item[0]} style={{
                  padding: 20,
                  border: "1px solid rgba(160,130,255,0.25)",
                  borderRadius: 15,
                  background: "rgba(255,255,255,0.035)"
                }}>
                  <div style={{ color: "#a78bfa", fontSize: 13 }}>{item[0]}</div>
                  <b style={{ display: "block", marginTop: 13 }}>{item[1]}</b>
                  <small style={{ opacity: 0.65 }}>{item[2]}</small>
                </div>
              ))}
            </div>

            <footer style={{ marginTop: 70 }}>
              FILMFORGE AI · BUILD YOUR VISION
            </footer>
          </section>
        ) : (
          <section className="content">
            <div className="eyebrow">
              <Sparkles size={15} /> YOUR AI FILMMAKING STUDIO
            </div>
            <h1>Ideas into <span>cinema.</span></h1>
            <p className="subtitle">
              Create cinematic stories with your imagination and AI.
            </p>

            <div className="project-bar">
              <div><small>YOUR PROJECT</small><b>Untitled Film Project</b></div>
              <span className="draft">● Draft</span>
            </div>

            {active === "Script Studio" && <>
              <div className="section-heading">
                <div>
                  <h2>Script Studio</h2>
                  <p>Start with a story. Build something extraordinary.</p>
                </div>
                <span className="step">01 / 05</span>
              </div>

              <div className="editor">
                <div className="editor-top">
                  <b><Clapperboard size={17} /> STORY SCRIPT</b>
                  <span>WRITE YOUR STORY</span>
                </div>
                <textarea value={script}
                  onChange={e => setScript(e.target.value)}
                  placeholder="Once upon a time... Start writing your film story here." />
                <div className="editor-footer">
                  <span>{script.length} characters</span>
                  <button className="primary" onClick={createScenes}
                    disabled={!script.trim()}>
                    <WandSparkles size={17} /> Create storyboard <span>→</span>
                  </button>
                </div>
              </div>
            </>}

            {active === "Storyboard" && (
              <div className="module">
                <h2>Your Storyboard</h2>
                <p>Turn your script into individual scenes.</p>
                {scenes.length ? scenes.map(scene => (
                  <div className="scene" key={scene.id}>
                    <b>{scene.title}</b><p>{scene.text}</p>
                  </div>
                )) : (
                  <div className="empty">
                    <Film size={30} />
                    <p>Your scenes will appear here.</p>
                    <button className="primary"
                      onClick={() => setActive("Script Studio")}>
                      Write a script first
                    </button>
                  </div>
                )}
              </div>
            )}

            {active === "Video Generation" && (
              <Module icon={<Play />} title="AI Video Generation"
                desc="Your scene-to-video generation workspace will be connected to an AI video provider." />
            )}
            {active === "Voice & Audio" && (
              <Module icon={<Mic />} title="Voice & Audio Studio"
                desc="Plan narration, voiceovers, background music and sound effects." />
            )}
            {active === "Render & Export" && (
              <Module icon={<Download />} title="Render & Export"
                desc="Your final film assembly and MP4 export workspace." />
            )}

            <div className="next-card">
              <Sparkles size={20} />
              <div>
                <b>Made for storytellers.</b>
                <p>Your creative journey starts with one idea.</p>
              </div>
            </div>
            <footer>FILMFORGE AI · BUILD YOUR VISION</footer>
          </section>
        )}
      </main>
    </div>
  );
}

function Module({ icon, title, desc }) {
  return (
    <div className="module">
      <div className="module-icon">{icon}</div>
      <h2>{title}</h2>
      <p>{desc}</p>
      <span className="coming">IN DEVELOPMENT</span>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
