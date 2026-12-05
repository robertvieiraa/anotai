import { IconeGithub, IconeInstagram } from './Icones'

const INSTAGRAM_URL = 'https://www.instagram.com/robertv.dev/'
const GITHUB_URL = 'https://github.com/robertvieiraa/'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 px-6 py-6 text-center">
      <div className="flex justify-center gap-3">
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:opacity-80">
          <IconeInstagram />
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:opacity-80">
          <IconeGithub />
        </a>
      </div>
      <p className="mt-4 text-sm">
        <span className="text-brand">Anotaí</span>. Desenvolvido por Robert Vieira.
      </p>
    </footer>
  )
}
