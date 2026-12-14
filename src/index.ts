import { Application, loader, state } from "https://cdn.jsdelivr.net/npm/melonjs@20/+esm";
// Make sure to import or define DataManifest and PlayScreen from your project files:
// import DataManifest from "./manifest";
// import PlayScreen from "./screens/play";

async function initGame(): Promise<void> {
  // Note: Your HTML uses <div id="game">, so you may want to change "screen" to "game" below
  const app = new Application(1218, 562, { 
    parent: "game", 
    scale: "auto" 
  });

  await app.init();

  loader.preload(DataManifest, () => {
    state.set(state.PLAY, new PlayScreen());
    state.change(state.PLAY, false);
  });
}

initGame();
