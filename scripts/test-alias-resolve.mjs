function candidati(specifier, parentURL) {
  if (specifier.startsWith('@/')) {
    const mapped = new URL(`../src/${specifier.slice(2)}`, import.meta.url)
    return [mapped.href, `${mapped.href}.ts`, `${mapped.href}.tsx`]
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && !/\.[a-z0-9]+$/i.test(specifier) && parentURL) {
    const mapped = new URL(specifier, parentURL)
    return [mapped.href, `${mapped.href}.ts`, `${mapped.href}.tsx`]
  }
  return [specifier]
}

export async function resolve(specifier, context, nextResolve) {
  const lista = candidati(specifier, context.parentURL)
  if (lista.length === 1 && lista[0] === specifier) {
    return nextResolve(specifier, context)
  }
  let ultima
  for (const candidat of lista) {
    try {
      return await nextResolve(candidat, context)
    } catch (err) {
      ultima = err
    }
  }
  throw ultima
}
