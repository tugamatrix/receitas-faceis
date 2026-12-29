/* Receitas Fáceis: funciona offline.
   Guarda a página logo na instalação e, em segundo plano, todas as fotos. */
var VER = 'v1798541339';
var SHELL = 'rf-shell-' + VER;
var IMGS = 'rf-img-v1';
var FONTS = 'rf-fonts-v1';
var CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/chef-180.png', 'icons/chef-192.png', 'icons/chef-512.png'];
var ALL_IMGS = ["img/foto/acorda-de-perdiz.jpg", "img/foto/almofada-okara-beringela.jpg", "img/foto/almofadas-pescada-filo.jpg", "img/foto/almondegas-de-atum.jpg", "img/foto/almondegas-frango-cottage.jpg", "img/foto/ameijoas-a-bulhao-pato-bimby.jpg", "img/foto/areias-do-sorraia.jpg", "img/foto/arrepiados-de-almoster.jpg", "img/foto/arroz-de-grelos.jpg", "img/foto/arroz-de-lingueirao.jpg", "img/foto/arroz-de-pato.jpg", "img/foto/arroz-de-sushi.jpg", "img/foto/arroz-doce-soja.jpg", "img/foto/artisan-bread.jpg", "img/foto/atum-braseado.jpg", "img/foto/bacalhau-com-natas-leve.jpg", "img/foto/bacalhau-gomes-de-sa.jpg", "img/foto/bacalhau-no-forno-beira-baixa.jpg", "img/foto/bacalhau-ze-do-pipo.jpg", "img/foto/baguetes-bimby.jpg", "img/foto/baklava.jpg", "img/foto/banana-toast.jpg", "img/foto/barras-energeticas.jpg", "img/foto/batatas-bravas.jpg", "img/foto/batatas-crocantes.jpg", "img/foto/batido-de-inverno.jpg", "img/foto/batido-maca-chia-aveia.jpg", "img/foto/bifes-de-atum-molho-tomate.jpg", "img/foto/bifes-vitela-limao-mostarda.jpg", "img/foto/biga-pre-fermento.jpg", "img/foto/biscoitos-de-aveia.jpg", "img/foto/bochechas-de-vitela.jpg", "img/foto/bola-de-carne-rapida.jpg", "img/foto/bolachas-aveia-banana.jpg", "img/foto/bolas-energeticas-tamaras-cacau-amendoim.jpg", "img/foto/bolinhas-alfarroba-coco.jpg", "img/foto/bolinhas-cenoura.jpg", "img/foto/bolinhas-mirtilo-caju.jpg", "img/foto/bolinhos-de-requeijao.jpg", "img/foto/bolo-aveia-maca-sem-farinha.jpg", "img/foto/bolo-banana-aveia.jpg", "img/foto/bolo-branco.jpg", "img/foto/bolo-chocolate-banana-aveia.jpg", "img/foto/bolo-coco-banana.jpg", "img/foto/bolo-de-aipim.jpg", "img/foto/bolo-de-azeite-beira-baixa.jpg", "img/foto/bolo-de-fuba.jpg", "img/foto/bolo-de-manga.jpg", "img/foto/bolo-de-mel-da-madeira.jpg", "img/foto/bolo-de-natal-acores.jpg", "img/foto/bolo-do-caco.jpg", "img/foto/bolo-humido-coco.jpg", "img/foto/bolo-licor-beirao.jpg", "img/foto/bolo-maca-aveia.jpg", "img/foto/bolo-maca-banana.jpg", "img/foto/bolo-monstro-das-bolachas.jpg", "img/foto/bolo-podre-alentejano.jpg", "img/foto/bolo-rei-bimby.jpg", "img/foto/bolo-santa-helena.jpg", "img/foto/bolo-tamaras-nozes.jpg", "img/foto/brioche.jpg", "img/foto/broas-alentejanas.jpg", "img/foto/caldeirada-borrego-batata-doce.jpg", "img/foto/caldeirada-de-mexilhoes.jpg", "img/foto/caldeirada-de-peixe.jpg", "img/foto/canja-de-conquilhas.jpg", "img/foto/canja-madeirense.jpg", "img/foto/capuchas-da-ilha.jpg", "img/foto/caracois.jpg", "img/foto/carapaus-alimados.jpg", "img/foto/carne-de-porco-a-alentejana.jpg", "img/foto/carne-porco-vinha-dalhos.jpg", "img/foto/chambao-estufado.jpg", "img/foto/chanfana-de-borrego.jpg", "img/foto/coelho-a-moda-de-tras-os-montes.jpg", "img/foto/coelho-cerveja-preta.jpg", "img/foto/coelho-estufado-bimby.jpg", "img/foto/cogumelos-recheados-bacon.jpg", "img/foto/colines-bimby.jpg", "img/foto/creme-brocolos-espinafres-feta.jpg", "img/foto/creme-caseiro-da-guarda.jpg", "img/foto/creme-de-camarao.jpg", "img/foto/croissants-bimby.jpg", "img/foto/croquetes-de-carne.jpg", "img/foto/croquetes-rabo-de-boi.jpg", "img/foto/cuscuz-vegetais-grelhados.jpg", "img/foto/danoninhos-caseiros.jpg", "img/foto/doce-de-diospiro.jpg", "img/foto/doces-regionais-do-algarve.jpg", "img/foto/empadas-de-castelo-branco.jpg", "img/foto/ensaimadas-bimby.jpg", "img/foto/esparguete-carbonara.jpg", "img/foto/espirais-brioche-enchidos.jpg", "img/foto/falafel.jpg", "img/foto/feijoada-de-lulas.jpg", "img/foto/feijoada-de-seitan.jpg", "img/foto/feijoada-lingueirao-batata-doce.jpg", "img/foto/fermento-natural.jpg", "img/foto/fizz-de-limao.jpg", "img/foto/focaccia-genovesa.jpg", "img/foto/folar-transmontano.jpg", "img/foto/frango-arroz-bracarense.jpg", "img/foto/frango-com-amendoas.jpg", "img/foto/frango-com-molho-de-leitao.jpg", "img/foto/gambao-forno-pimentos.jpg", "img/foto/gelado-de-oreo.jpg", "img/foto/hamburguer-bolo-do-caco.jpg", "img/foto/hamburguer-lentilha-quinoa.jpg", "img/foto/harissa.jpg", "img/foto/humus-de-abacate.jpg", "img/foto/humus-de-grao-bimby.jpg", "img/foto/iogurte-grego-bimby.jpg", "img/foto/iogurtes-variados.jpg", "img/foto/isco-de-centeio.jpg", "img/foto/kugelhopf-alsaciano.jpg", "img/foto/kugelhopf-vienense.jpg", "img/foto/lombinho-porco-maca.jpg", "img/foto/macarons-bimby.jpg", "img/foto/macarons-ganache-chocolate.jpg", "img/foto/macarons.jpg", "img/foto/macas-assadas-recheadas.jpg", "img/foto/manteiga-de-amendoim.jpg", "img/foto/massa-azeda-com-maca.jpg", "img/foto/massa-brioche-estender.jpg", "img/foto/massa-camarao-feta.jpg", "img/foto/massa-mae-quatro-passos.jpg", "img/foto/massa-pao-basica-bimby.jpg", "img/foto/massa-pao-branco-rabanadas.jpg", "img/foto/massa-pao-enriquecida-bimby.jpg", "img/foto/massa-pao-rapida-bimby.jpg", "img/foto/massa-para-quiche.jpg", "img/foto/massa-pizza-bimby.jpg", "img/foto/massa-pizza-fina-cerveja.jpg", "img/foto/massas-basicas-robo.jpg", "img/foto/mexidos-de-natal.jpg", "img/foto/migas-da-lousa.jpg", "img/foto/migas-doces.jpg", "img/foto/milho-frito.jpg", "img/foto/mini-cheesecake-morango-pistacio.jpg", "img/foto/mini-focaccias-espelta.jpg", "img/foto/molho-pesto.jpg", "img/foto/nuggets-de-peru.jpg", "img/foto/ossobuco-estufado.jpg", "img/foto/ossobuco-panela-pressao.jpg", "img/foto/overnight-oats.jpg", "img/foto/ovos-moles-de-aveiro.jpg", "img/foto/paezinhos-de-azeite-bimby.jpg", "img/foto/panquecas-fit-proteicas.jpg", "img/foto/panquecas-iogurte-chia.jpg", "img/foto/pao-alentejano-bimby.jpg", "img/foto/pao-caseiro-fermento-natural.jpg", "img/foto/pao-com-biga.jpg", "img/foto/pao-com-chourico.jpg", "img/foto/pao-com-poolish.jpg", "img/foto/pao-da-avo-recheado.jpg", "img/foto/pao-de-brioche-bimby.jpg", "img/foto/pao-de-forma-bimby.jpg", "img/foto/pao-de-forma-integral-bimby.jpg", "img/foto/pao-de-forma-sesamo-bimby.jpg", "img/foto/pao-de-lo-de-freitas.jpg", "img/foto/pao-de-massa-azeda.jpg", "img/foto/pao-de-pita-bimby.jpg", "img/foto/pao-de-presunto-bimby.jpg", "img/foto/pao-de-viena-muesli.jpg", "img/foto/pao-doce.jpg", "img/foto/pao-farelo-nozes-cenoura-maca.jpg", "img/foto/pao-forma-massa-mae.jpg", "img/foto/pao-frutos-secos-bimby.jpg", "img/foto/pao-grao-de-bico.jpg", "img/foto/pao-integral-cerveja-bimby.jpg", "img/foto/pao-manteiga-nozes-bimby.jpg", "img/foto/pao-massa-mae.jpg", "img/foto/pao-massa-velha-caseiro.jpg", "img/foto/pao-massa-velha-isco.jpg", "img/foto/pao-massa-velha-mfp.jpg", "img/foto/pao-metodo-direto.jpg", "img/foto/pao-milho-marroquino.jpg", "img/foto/pao-oregaos-tomate-seco.jpg", "img/foto/pao-proteico.jpg", "img/foto/pao-recheado.jpg", "img/foto/pao-rustico-bimby.jpg", "img/foto/paozinho-leite-proteico.jpg", "img/foto/papo-secos.jpg", "img/foto/parfait-iogurte.jpg", "img/foto/pastilla-de-pombo.jpg", "img/foto/pate-de-salmao.jpg", "img/foto/patxaran-caseiro.jpg", "img/foto/pipis-estufados.jpg", "img/foto/pipocas-caramelo-piri-piri.jpg", "img/foto/pizza-margherita.jpg", "img/foto/polvo-a-moda-do-minho.jpg", "img/foto/polvo-guisado-do-faial.jpg", "img/foto/poolish-pre-fermento.jpg", "img/foto/pudim-de-chia.jpg", "img/foto/pudim-de-leite-varoma.jpg", "img/foto/pudim-de-peixe-espada-preto.jpg", "img/foto/queijadas-de-requeijao.jpg", "img/foto/queques-mel-canela.jpg", "img/foto/quiche-fiambre-cogumelos.jpg", "img/foto/quiche-frango-caril.jpg", "img/foto/quiche-legumes-queijo-fresco.jpg", "img/foto/quiche-tofu-alho-frances.jpg", "img/foto/quiche-tofu.jpg", "img/foto/raia-com-molho-de-pitau.jpg", "img/foto/rancho-transmontano.jpg", "img/foto/requentado-ribatejano.jpg", "img/foto/risotto-a-bulhao-pato.jpg", "img/foto/rolo-carne-farinheira.jpg", "img/foto/salame-chocolate-speculoos.jpg", "img/foto/sangria-champanhe-frutos-vermelhos.jpg", "img/foto/sangria-de-kiwi.jpg", "img/foto/sardinhas-ao-sal.jpg", "img/foto/smoothie-bowl.jpg", "img/foto/sopa-de-beldroegas.jpg", "img/foto/sopa-de-cacao.jpg", "img/foto/sopa-de-castanhas.jpg", "img/foto/sopa-de-queijo-acores.jpg", "img/foto/sopa-do-espirito-santo.jpg", "img/foto/sopa-feijao-com-couves.jpg", "img/foto/sopa-feijao-verde-ovo-escalfado.jpg", "img/foto/sopa-peixe-marisco-bimby.jpg", "img/foto/sopa-peixe-maruca-bimby.jpg", "img/foto/strogonoff-peru-cogumelos.jpg", "img/foto/suicos-e-meias-noites.jpg", "img/foto/tarte-de-amendoa.jpg", "img/foto/tarte-espargos-tomate.jpg", "img/foto/tiramisu.jpg", "img/foto/tomatada-alentejana.jpg", "img/foto/torta-abacate-cacau.jpg", "img/foto/torta-figo-amendoa.jpg", "img/foto/torta-maca-sem-farinha.jpg", "img/foto/tortas-de-azeite-bimby.jpg", "img/foto/tranca-recheada-maca-nozes.jpg", "img/foto/trifle-morango-tiramisu.jpg", "img/foto/trutas-a-moda-de-braganca.jpg", "img/foto/wraps-caseiros.jpg", "img/info/almondegas-frango-cottage.webp", "img/info/arroz-de-pato.webp", "img/info/artisan-bread.jpg", "img/info/bacalhau-com-natas-leve.webp", "img/info/banana-toast.webp", "img/info/batatas-crocantes.jpg", "img/info/biscoitos-de-aveia.jpg", "img/info/bolo-de-aipim.jpg", "img/info/bolo-santa-helena.webp", "img/info/brioche.jpg", "img/info/broas-alentejanas.webp", "img/info/caldeirada-de-peixe.jpg", "img/info/creme-brocolos-espinafres-feta.webp", "img/info/fermento-natural.jpg", "img/info/gelado-de-oreo.jpg", "img/info/macarons.jpg", "img/info/manteiga-de-amendoim.jpg", "img/info/massa-para-quiche.jpg", "img/info/ossobuco-estufado.webp", "img/info/ossobuco-panela-pressao.jpg", "img/info/panquecas-fit-proteicas.webp", "img/info/pao-caseiro-fermento-natural.jpg", "img/info/pao-grao-de-bico.webp", "img/info/pao-massa-mae.jpg", "img/info/pao-massa-velha-caseiro.jpg", "img/info/pao-massa-velha-isco.jpg", "img/info/pao-massa-velha-mfp.jpg", "img/info/pao-milho-marroquino.jpg", "img/info/pao-proteico.webp", "img/info/pao-recheado.webp", "img/info/paozinho-leite-proteico.webp", "img/info/papo-secos.jpg", "img/info/pastilla-de-pombo.jpg", "img/info/pequenos-almocos-chia.webp", "img/info/pipocas-caramelo-piri-piri.jpg", "img/info/queques-mel-canela.jpg", "img/info/quiche-fiambre-cogumelos.jpg", "img/info/quiche-frango-caril.jpg", "img/info/quiche-legumes-queijo-fresco.jpg", "img/info/quiche-tofu-alho-frances.jpg", "img/info/quiche-tofu.webp", "img/info/risotto-a-bulhao-pato.jpg", "img/info/salame-chocolate-speculoos.jpg", "img/info/sardinhas-ao-sal.jpg", "img/info/sopa-de-cacao.webp", "img/info/strogonoff-peru-cogumelos.jpg", "img/info/tarte-espargos-tomate.jpg", "img/info/tiramisu.jpg"];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(SHELL).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('rf-shell-') === 0 && k !== SHELL; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }).then(function () { precacheImages(); })
  );
});

function precacheImages() {
  return caches.open(IMGS).then(function (c) {
    return c.keys().then(function (have) {
      var got = {}; have.forEach(function (r) { got[new URL(r.url).pathname.split('/img/')[1]] = 1; });
      var todo = ALL_IMGS.filter(function (p) { return !got[p.slice(4)]; });
      if (!todo.length) return;
      var i = 0;
      function next() {
        if (i >= todo.length) return Promise.resolve();
        var batch = todo.slice(i, i + 6); i += 6;
        return Promise.all(batch.map(function (p) {
          return fetch(p).then(function (r) { if (r.ok) return c.put(p, r); }).catch(function () {});
        })).then(next);
      }
      return next().then(function () {
        return self.clients.matchAll().then(function (cl) { cl.forEach(function (x) { x.postMessage({ type: 'offline-ready' }); }); });
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Fontes do Google: usa a cópia guardada e atualiza por trás
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (r) { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // Página: tenta a rede (para receber receitas novas) e cai para a cópia guardada
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone(); caches.open(SHELL).then(function (c) { c.put('index.html', copy); });
      return r;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }

  // Fotos e restantes ficheiros: primeiro a cópia guardada
  var isImg = url.pathname.indexOf('/img/') !== -1;
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      if (r.ok) { var copy = r.clone(); caches.open(isImg ? IMGS : SHELL).then(function (c) { c.put(req, copy); }); }
      return r;
    });
  }));
});
