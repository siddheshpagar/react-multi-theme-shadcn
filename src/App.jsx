import electronLogo from './assets/react.svg'
import ThemeModeToggle from './components/ThemeModeToggle'
import { ThemeProvider } from './components/ThemeProvider'
// import ThemeModeToggle from './components/ThemeModeToggle'
// import { ThemeProvider } from './components/ThemeProvider'
import Versions from './components/Versions'
// import Versions from './components/Versions'

function App() {
  const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  return (
    <ThemeProvider>
      <main className="h-svh text-center bg-background p-20">
        <img alt="Electron Logo" className="w-32 mx-auto mb-8 animate-pulse" src={electronLogo} />
        <h1 className="text-foreground/50 text-4xl font-bold mb-4">
          Build an Electron app with <span className="text-primary font-semibold">React</span> and{' '}
          <span className=" text-foreground font-semibold">TypeScript</span>
        </h1>
        <div className="bg-foreground/10 p-4 rounded-lg inline-block mb-8">
          <p className="text-foreground/80">
            Press <code className="bg-foreground/30 px-2 py-1 rounded">F12</code> to open DevTools
          </p>
        </div>
        <div className="flex gap-4 justify-center items-center mb-12">
          <a
            href="https://electron-vite.org/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 text-primary-foreground 
            bg-primary hover:bg-secondary rounded-full transition-colors"
          >
            Documentation
          </a>
          <ThemeModeToggle/>
        </div>
        <Versions/>
        <div className="text-primary font-semibold">lolo</div>
      </main>
      
    </ThemeProvider>
  )
}
 
export default App