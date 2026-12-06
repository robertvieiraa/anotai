import { IconeGithub, IconeInstagram } from './Icones'

const INSTAGRAM_URL = 'https://www.instagram.com/robertv.dev/'
const GITHUB_URL = 'https://github.com/robertvieiraa/'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 px-6 py-6 text-center sm:flex sm:py-4 sm:flex-row-reverse sm:items-center sm:justify-between sm:text-left">
      <div className="flex justify-center gap-3">
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:opacity-80">
          <IconeInstagram />
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:opacity-80">
          <IconeGithub />
        </a>
      </div>
      <p className="mt-4 text-sm sm:mt-0">
        <span className="text-brand">Anotaí</span>. Desenvolvido por Robert Vieira.
      </p>
    </footer>
  )
}
