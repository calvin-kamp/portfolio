// Prettier applies `singleQuote` to a whole .vue file, so <style> blocks would get the
// single quotes from <script>. This plugin wraps the CSS/SCSS/Less printer and always
// prints double quotes there, in .vue files as well as in .scss files.
import { parsers, printers } from 'prettier/plugins/postcss'

const { postcss } = printers

export default {
	// Re-exported so Prettier resolves the printer below for these parsers.
	parsers,
	printers: {
		postcss: {
			...postcss,
			print: (path, options, print) =>
				postcss.print(path, { ...options, singleQuote: false }, print),
		},
	},
}
