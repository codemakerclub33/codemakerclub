import { register } from 'node:module'
import { pathToFileURL } from 'node:url'

register('./test-alias-resolve.mjs', pathToFileURL('./scripts/test-alias-loader.mjs'))
