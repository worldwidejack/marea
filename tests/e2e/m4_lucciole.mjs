// Dal link in chat al giro, alla rivincita, al Borgo. Due contesti separati, entrambi ospiti.
export const timeout = 240000;

export default async function (ctx) {
  const { assert } = ctx;
  const p = await ctx.open('?test=1&home=1&net=0&nosound=1&lucciole=oggi');
  const { page } = p;
  const gara = async () => (await ctx.getState(page)).lucciole;
  const fino = (tick) => page.evaluate((n) => window.__game.test.luccioleFinoA(n), tick);
  let link;
  await ctx.test('si parte anche senza account, il tempo avanza da solo', async () => {
    await ctx.waitReady(page, 60000);
    await ctx.waitState(page, (s) => s.lucciole?.fase === 'pronto', 30000);
    await ctx.shot(page, 'via');
    await page.tap('#mzLucciole .vai');
    await ctx.waitState(page, (s) => s.lucciole?.tick > 1, 15000);
    assert.equal((await gara()).ombre, 0);
    await fino(3000);
    const g = await gara();
    assert.equal(g.fase, 'fine');
    assert.ok(g.raccolte > 0);
    await ctx.shot(page, 'arrivo');
  });
  await ctx.test('la condivisione contiene solo giorno e tocchi', async () => {
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (s) => { window.linkCopiato = s; } } });
    });
    await page.tap('#mzLucciole .riga button:not(.vai)');
    const g = await gara();
    link = '?lucciole=' + [g.giorno, ...g.tocchi].join('.');
    assert.equal(await page.evaluate(() => window.linkCopiato), new URL(page.url()).origin + '/' + link);
  });
  await ctx.test('si può battere la propria scia, uscire e giocare normalmente', async () => {
    await page.tap('#mzLucciole .vai');
    await fino(430);
    assert.equal((await gara()).ombre, 1);
    await ctx.shot(page, 'scia');
    await page.keyboard.press('Escape');
    await page.tap('#mzHome .gioca');
    await ctx.waitState(page, (s) => !s.home.aperta && s.lucciole.fase === 'titolo', 15000);
    ctx.noErrors(p, 'ritorno');
  });
  await p.close();
  await ctx.test('un secondo giocatore vede la scia dal link, senza record locale', async () => {
    const q = await ctx.open(link + '&test=1&home=1&net=0&nosound=1');
    await ctx.waitReady(q.page, 60000);
    await ctx.waitState(q.page, (s) => s.lucciole?.fase === 'pronto', 30000);
    await q.page.keyboard.press('Space');
    await ctx.waitState(q.page, (s) => s.lucciole?.ombre === 1 && s.lucciole.tick > 0, 15000);
    await q.page.evaluate(() => window.__game.test.luccioleFinoA(3000));
    const esito = await q.page.locator('#mzLucciole .cartello small').first().textContent();
    assert.ok(/^(Hai vinto|Pari al centesimo|Ti mancano)/.test(esito), esito);
    ctx.noErrors(q, 'link');
    await q.close();
  });
}
