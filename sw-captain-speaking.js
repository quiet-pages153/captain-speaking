
const APP = 'captain-speaking';
const APP_V = "10";
const CACHE = APP + '-' + APP_V;
const REQUIRED = {"index.html":"0dca3e9e6c47c44a11f11cd196f52ebb184cdbccaa9bffac93c09315789f8431","manifest.webmanifest":"1d64087329f4c2fc86f8446ecfd3fa2ddc8b371038e03fde596795655d22f51a","icon-192.png":"8d6556bd8b344dbe334b5497ed031fb70479de9b98bb4a279885aa2e42949844","icon-512.png":"8623f7938a993403de746982d6dfa08c55f9f74c640562389e0aea5de22b7071","icon-maskable-512.png":"b577686c22744dcf3c5a246320e91dee7f5d84902f856ab072945c3c104683cb","apple-touch-icon.png":"e0022247ab7978139d1af4749e086c4cae6bde16c5b8483739ea1a6bb5b88fb1"};
const OPTIONAL = {"assets/audio-000.mp3":"54f265b54c3e0846280dffbcff88a3243ee1b7c06755e13759e69e32d7f2cc56","assets/audio-001.mp3":"82af6ff26de18993f9abde442a22402a2f63fcb0e835e44ed85df5e34446feef","assets/audio-002.mp3":"a6e113c2fa844e836adb3bc6cd95334ed17bbf2581c91279dbbe48391cfb3711","assets/audio-003.mp3":"45e343bad2145e046003082274d8bfd48f4285bf6408a0de6723f83302e7d4c4","assets/audio-004.mp3":"04918513106e80f59a7c4e1bcddcbd3cfa15252e8204c38d2fc199de0bd3f52a","assets/audio-005.mp3":"b2a143269fd858396c56f3a6b4140c06e02107566ee5002c26fc35455c6b6679","assets/audio-006.mp3":"3441933369f511e935f90137f2aaf00e5393983f380d00771f81d01095a7b19c","assets/audio-007.mp3":"5781575b425affec10a3e8a6ae7c2dc2143630a68aa363485c8147d6554e4049","assets/audio-008.mp3":"f22d6646f5a5740ab99b88096f122d3c587b5821b783b8afb2eb6abc070dc1dc","assets/audio-009.mp3":"11f6803671d9ffc224d75903f31090bb5d1031e4d017fdaf57d1cf5d8885da47","assets/audio-010.mp3":"7cbf0881f70cddfea543fc46e5699cbdbb6c2d2b332864fc0c58192ec4cfbb54","assets/audio-011.mp3":"d077ea07d61ec0777d89c5e6f45d0334cd218a8f193f96899e24c9c58dbf7527","assets/audio-012.mp3":"c09d5a2b54be42bb8d4ad7cdfa458cf8f79d6dd4e201468ba3f3d60fd39498b1","assets/audio-013.mp3":"cd40f91284144e8642a73bd5ed7a565d078208d6ca6ee3cbd4440bb28d042d36","assets/audio-014.mp3":"de3de8d5da546e3c1368992d4b778271e093385392066ded01e7067084cfebaf","assets/audio-015.mp3":"ab681d108d26c9ae7c402aa2e4b9abc31b14d8c5df29b567a2f7ca9803ead577","assets/audio-016.mp3":"ea272f38dd0d3de0b42fc705b19627a715b43f27489144321541c6d283147af4","assets/audio-017.mp3":"f2ae644ae0aaaeddb048f4e864e1ecabae051b7b511e45d4a2a99e96ed9f9ea2","assets/audio-018.mp3":"86191cb1cb2fa4b8ac606105228a4a9fd353ec91ad8e7789fb964067bc8d9407","assets/audio-019.mp3":"157345d548e9607e116c927e52b3774902a27c1fdd5f71a8b8b72f2c691b1d0d","assets/audio-020.mp3":"7d3cc91db75255b2b9b5284cc6719bf560849362380db4d2872ff13088ad4159","assets/audio-021.mp3":"7893338d56a1e06f7e58a742ca572dd0009e30ec5b8a74b4e8893ca7f3d2c3b8","assets/audio-022.mp3":"e804240e73976bf9debf97aaa751d502ebc7e35a6326a3d38d3d29c273ae180c","assets/audio-023.mp3":"63b255ddf6783546de14ce7d4624d59e963ad29be8dd95e21b5fba72d5b12959","assets/audio-024.mp3":"b19a1369938e4f36eb692710eed799f6a98fe435161514ce03cd997b97b54ad4","assets/audio-025.mp3":"b576db6210ff8432b48b8d18c97a544c3a7f36164208d72308e3dd18dcdcd40e","assets/audio-026.mp3":"23703beba1aace174f0e4b9268bc32e05f3b25a3227d2cde9b32e9ce508e8591","assets/audio-027.mp3":"8513297059783f8bf7471295035810657dd833ba52a6fe6469dbfb7a9a8a0ff4","assets/audio-028.mp3":"92c8b2ce17fb56ed2172a0684594eb7e04a60e2789eee87d6eda817f06205057","assets/audio-029.mp3":"a7c4b8c0c591d94a11263eef17fa726b2baa87756cdef647e6ff30cba3699945","assets/audio-030.mp3":"fd1fddbb70b5574a4a791e3a93ca88afa17648e4b1902b6c186f9f72fc3a8b77","assets/audio-031.mp3":"121d92f24f764cd50e8c4a7933a5737fb67ffd34611db731e612ebe5ba928e15","assets/audio-032.mp3":"479e7d36ea57bc6eabed065c61a31110e4c658c5bada43591eb6414075e1c1e9","assets/audio-033.mp3":"054bd27b3ce57c8137b6327b235067bb11791c923fe35d8d0e9e9d76c5586bf7","assets/audio-034.mp3":"d427361a356e1d61de2edcc450227e5c586ded003dbbe458e1f5a1b493fa7a18","assets/audio-035.mp3":"2982437c06f6daf6a499343b7ed5a71e29a5e09b6dd25731c6885b05a8336d5f","assets/audio-036.mp3":"0d283487c47191db5b04bb41441fb173f37294716659c62ee1bd16bb9ccf8d04","assets/audio-037.mp3":"f22f6620b6c5deb770a6e9afae5cb6433305d9d5a74e8039b6b55d3528d93965","assets/audio-038.mp3":"31b02ff733986df63fe5118b31c3abffd713094d110b5bc4bc4f0f63f44a9f24","assets/audio-039.mp3":"87e7b4bfeadacf36895da54526ed4f52637fa87f5a5901b2af426d7240e733a1","assets/audio-040.mp3":"198cf3b12275a8b73b1fe42b581ff60563b87c352fb9e6870a03b208c9c236e7","assets/audio-041.mp3":"940548d4d6183076fba7f467a128c32cac8c7a19a2725ed59be0bd24a7731f66","assets/audio-042.mp3":"336dd841cbe489b682d60e9fb6926486bcee2770551a54ef2060f2d9a03744bf","assets/audio-043.mp3":"3b5fe9dbcfa16ae4479573aa6663c32e45fc51cd4aaed9abe5e88037620dd3e1","assets/audio-044.mp3":"bd741370bfc77add45a0f69f94f97f448ecb1f98ea840e6efa562fd2c8379ca7","assets/audio-045.mp3":"80c34b5e831c16d91fb8f5710a6013b4a48f40921229e50c4de04031c73ca5a8","assets/audio-046.mp3":"83802da7104ee85f58c2aab6dcdde6d575f6001979c98dbcbb1ccffc009b5577","assets/English-for-Everyday-Life-Book-0-A4-Booklet.pdf":"9d1c8908e83d9e28c2d081a4f19f41648bc36abf3fcac960bebdefaab443f0e6","assets/English-for-Everyday-Life-Book-1-A4-Booklet.pdf":"0cfd96c7d1464a42a6647a0a701d3a008fedbdd7193de2f889ca1963b1ed55d8","assets/English-for-Everyday-Life-Book-2-A4-Booklet.pdf":"c08a8313a9026d4ad2684bbf805a7a6158ee3aac6c91170665faad1cca59124f"};
const scope = new URL(self.registration.scope);
const index = new URL('index.html', scope);
const urls = new Set([...Object.keys(REQUIRED), ...Object.keys(OPTIONAL)].map(file => new URL(file, scope).href));

async function cacheFile(cache, file, hash) {
 const url = new URL(file, scope);
 const controller = new AbortController();
 const timeout = setTimeout(() => controller.abort(), 20000);
 try {
  const response = await fetch(url, {cache:'no-store', redirect:'error', signal:controller.signal});
  if (response.status !== 200) throw Error(file);
  const bytes = await response.clone().arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  if (actual !== hash) throw Error(file);
  await cache.put(url, response);
 } finally { clearTimeout(timeout); }
}

self.addEventListener('install', event => event.waitUntil((async () => {
 if (scope.pathname !== '/captain-speaking/' || new URL(self.location.href).searchParams.get('v') !== APP_V) {
  throw Error('scope or version mismatch');
 }
 const previous = self.registration.active;
 if (previous && new URL(previous.scriptURL).searchParams.get('v') === APP_V) throw Error('version must increase');
 const cache = await caches.open(CACHE);
 try {
  for (const [file, hash] of Object.entries(REQUIRED)) await cacheFile(cache, file, hash);
 } catch (error) {
  await caches.delete(CACHE);
  throw error;
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
 await self.clients.claim();
 const names = await caches.keys();
 await Promise.all(names.filter(name => /^captain-speaking-\d+$/.test(name)
    && Number(name.slice(APP.length + 1)) < Number(APP_V))
   .map(name => caches.delete(name)));
})()));

const offlineListeners = new Set();
let offlineTask;
function reportOffline(data) {
 for (const port of offlineListeners) port.postMessage(data);
}
async function cacheOptionalFiles() {
 const cache = await caches.open(CACHE);
 const missing = [];
 for (const [file, hash] of Object.entries(OPTIONAL)) {
  if (!await cache.match(new URL(file, scope))) missing.push([file, hash]);
 }
 let remaining = missing.length;
 reportOffline({remaining});
 for (const [file, hash] of missing) {
  try { await cacheFile(cache, file, hash); remaining--; } catch {}
  reportOffline({remaining});
 }
 reportOffline({remaining, done:true});
}
self.addEventListener('message', event => {
 if (event.data !== 'prepare-offline' || !event.ports[0]) return;
 const port = event.ports[0];
 offlineListeners.add(port);
 offlineTask ??= cacheOptionalFiles()
  .catch(() => reportOffline({error:true}))
  .finally(() => {
   for (const listener of offlineListeners) listener.close();
   offlineListeners.clear();
   offlineTask = null;
  });
 event.waitUntil(offlineTask);
});

self.addEventListener('fetch', event => {
 const request = event.request;
 const url = new URL(request.url);
 if (request.method !== 'GET' || !url.href.startsWith(scope.href) || url.pathname.endsWith('/version.json')) return;
 if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === index.pathname)) {
  event.respondWith(caches.open(CACHE).then(async cache => await cache.match(index) || Response.error()));
 } else if (urls.has(url.href)) {
  event.respondWith((async () => {
   const cached = await (await caches.open(CACHE)).match(url);
   if (!cached) return fetch(request);
   const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
   if (!range || (!range[1] && !range[2])) return cached;
   const blob = await cached.blob();
   const start = range[1] ? Number(range[1]) : Math.max(0, blob.size - Number(range[2]));
   const end = range[1] && range[2] ? Math.min(blob.size - 1, Number(range[2])) : blob.size - 1;
   if (start > end) return new Response(null, {status:416, headers:{'Content-Range':'bytes */'+blob.size}});
   return new Response(blob.slice(start,end+1,blob.type), {status:206,headers:{
    'Content-Type':blob.type,'Content-Length':String(end-start+1),
    'Content-Range':`bytes ${start}-${end}/${blob.size}`,'Accept-Ranges':'bytes'
   }});
  })());
 }
});
