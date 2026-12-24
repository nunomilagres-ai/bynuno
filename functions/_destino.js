// Destinos aceites depois do início de sessão: só o próprio byNuno.
// Sem isto, uma ligação preparada por terceiros podia levar a um site falso
// (ou, com "javascript:", correr código na página de entrada).
// Usado pelas funções do login e pela página Login: não importar nada do servidor aqui.
export function destinoSeguro(pedido, base) {
  if (!pedido) return null;
  let url, origem;
  try {
    url = new URL(pedido, base);
    origem = new URL(base);
  } catch {
    return null;
  }
  const mesmoSitio = url.protocol === origem.protocol && url.host === origem.host;
  const doByNuno = url.protocol === 'https:' &&
    (url.hostname === 'bynuno.com' || url.hostname.endsWith('.bynuno.com'));
  return mesmoSitio || doByNuno ? url.href : null;
}
