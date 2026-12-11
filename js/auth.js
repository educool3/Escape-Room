/* Login local pentru GitHub Pages: barieră de interfață, nu autorizare pe server.
   Parolele nu sunt incluse în clar. Verificatorii publici pot fi testați offline. */
(function (global) {
  'use strict';
  // Lista activă de conturi este accounts.json, administrată din pagina admin/.
  // Lista de mai jos e doar rezerva pentru când fișierul nu se poate citi (de ex. file://).
  var ACCOUNTS = {
  "user01": {
    "salt": "2ae36510aba9b061de073e089b8f4860",
    "hash": "79abcffa8a8c8d7d2000b92b4646ccb246e0373ce678dd8db061ed88e70af3bd",
    "role": "student"
  },
  "user02": {
    "salt": "9e3f33ea5b64348b35429de95c74f573",
    "hash": "2454627724b9b9e82521e1d45a22f5fdd437edf7e195bd37a3993855c70eaea6",
    "role": "student"
  },
  "user03": {
    "salt": "2b5e39f9644a7015a861a5426f43b3db",
    "hash": "dc2b27302983012f2488f7d2af57dee4037470d2266808f57ebd5ecdf43604b2",
    "role": "student"
  },
  "user04": {
    "salt": "4a74a7f8ed6a1e8ffe5376e3f0e78ac6",
    "hash": "c388a1b50eb7f41061f5bb4a5146362f7f44145ada316276fb6051a39e2f89ce",
    "role": "student"
  },
  "user05": {
    "salt": "05d999b0f040667a40353704822306a4",
    "hash": "9295631e1d339c2b860ff012cbeb9d308be487375e4c08b28142dbad2b480f14",
    "role": "student"
  },
  "user06": {
    "salt": "70dc0d1970a7c310dd4bfb6599b1d2ed",
    "hash": "63367c0d3eaa399e98194e99d2e85fa432a4fbd12cdb0065d4a133a4cc0169cb",
    "role": "student"
  },
  "user07": {
    "salt": "13229dde851a32d2122802d944e1746e",
    "hash": "390730400b70eada79d856d909a181cbe6fdfd2572398437880f55a6d68945c8",
    "role": "student"
  },
  "user08": {
    "salt": "31c8124334037bd07c935fb1f096fa9f",
    "hash": "ac5fc8da4bf68f56049a2cdd08050ca71071243862de917dda195e507251099a",
    "role": "student"
  },
  "user09": {
    "salt": "47944962d43cdbd0d8e3fc8a6f057c54",
    "hash": "2cff00cb91b85461a6f1cec9fc42a60dc6d72b7b9498bbff4f9a35a33c62da7e",
    "role": "student"
  },
  "user10": {
    "salt": "330f05986692c5d1e4a7b4bd1a6721d8",
    "hash": "3282a8dbd0b723c6b98f2f62afba55e24834e8b7d0a0ceae2e8984747b2aacfd",
    "role": "student"
  },
  "user11": {
    "salt": "ad19a01a1ce73c1019b6d8b7b694977b",
    "hash": "f564c3b2daf68275aa073ba2075ff4cfb71c905ef8766bcaf71f44f1a22c80a5",
    "role": "student"
  },
  "user12": {
    "salt": "a256588b8fa47199c8010368945aa110",
    "hash": "42ff27f882d95ffbe5458359ff83ed8833b2ed18a077c08cd9b7f4edf5271d95",
    "role": "student"
  },
  "user13": {
    "salt": "1d19f1a6838a9ed3d6430291d0cc4af6",
    "hash": "014369575b4b0d2c29f6ee306a6d224fb4a86ec2d8499c7e7bc9066fd4d49192",
    "role": "student"
  },
  "user14": {
    "salt": "a1eadd710bbf62f943fb4b93d4b0d545",
    "hash": "11ab652ec1a608d49ad71f89dc0a79a8617b1accc172a88ca929973fa7afba03",
    "role": "student"
  },
  "user15": {
    "salt": "bc0f6542e6d6b83e60b4deeec7f806de",
    "hash": "70298746eb4317fbe5f357cb5c3b9bbb11c88171d435d3f7c3cd85ca3a1a8732",
    "role": "student"
  },
  "user16": {
    "salt": "ec2b48861cdfa377c0665fa5e1dcb342",
    "hash": "e8e08b0dfcfa3b6bc1ce4bedae24e58c29acca05fd9d1e18e967debbeb81ccee",
    "role": "student"
  },
  "user17": {
    "salt": "c63a6a8efcf32939889d6878c71246f0",
    "hash": "af236bd36b104226cacf4ec354e14c0828da99998e8dfb241ff2bf79188d8c9c",
    "role": "student"
  },
  "user18": {
    "salt": "70c67556cb2962f2f26f5103e3645951",
    "hash": "588bfba6fbdfbbead5b9d09796cb8f5d4c9effc2e73f6054d2028e1243e47efa",
    "role": "student"
  },
  "user19": {
    "salt": "d6a9c49705d547de13533e40b607464e",
    "hash": "0826a8f2e200dfce23cc835689862cc19ab7b311287ed551d27e6ba887c099d4",
    "role": "student"
  },
  "user20": {
    "salt": "1463bdf01c96dbedea0661b2b6b0c519",
    "hash": "a32ba86b6555363b3a5864467e8fc44c5bee987005b6eeedc6e0da0b850c309e",
    "role": "student"
  },
  "user21": {
    "salt": "b7188431cdbdca37c159466ba8fbc04a",
    "hash": "c1c667c388046654d421afa460286ec5b44d639428bd58bcc4565848a3fe6103",
    "role": "student"
  },
  "user22": {
    "salt": "a6f249e1512d73af417491b00de512aa",
    "hash": "417b304a75b10482499113c4d197c26f1c508e37f5643890528307752c5b98a3",
    "role": "student"
  },
  "user23": {
    "salt": "9433ac3764c3c3413a41c490d10ed2da",
    "hash": "e3cabb407ab78af3004d6d9444f019b9dd127e03237a7cf2f527ffbd2d618564",
    "role": "student"
  },
  "user24": {
    "salt": "6222faa2bd96e038aac394b187e2ebcd",
    "hash": "ee1cb5e292d9404d41cd01daeefab2d057e3860b8eb16ec2990b7ea8848032b3",
    "role": "student"
  },
  "user25": {
    "salt": "69c259520d1d070b73265a45b82aa89c",
    "hash": "5beade630c5c8b0ad1780e269c9b66f2bd4c56a054427d71f53450dfff7b81c1",
    "role": "student"
  },
  "user26": {
    "salt": "5f569d695d8731af5c634807c1cc3123",
    "hash": "1970712d44640e81729cfcbb3dbb54d009df13e8835b8a9c44d9e3ab33727741",
    "role": "student"
  },
  "user27": {
    "salt": "6d08f19dd80bffecdfa835f2e68a679a",
    "hash": "bb89dae6dd03440b95392f691e57a6fb92976b90e4b5f8695902f25af968f702",
    "role": "student"
  },
  "user28": {
    "salt": "1741644fdcdf25d2e149ee97638a08b1",
    "hash": "70ca4a3894f905783b1acd2ca622200f143670ee02e47ba9fad1609bb6395018",
    "role": "student"
  },
  "user29": {
    "salt": "a15cfafef91dcc8d36a5c492a709607a",
    "hash": "e73f572cfa34efbb777cd6e1a587ac9d803e4f7de9afaa32cc86e8f56c310beb",
    "role": "student"
  },
  "user30": {
    "salt": "a70e8af6c951b2fae2f64a94f00525fe",
    "hash": "bd3b1eb597957dc283a337cff135ff3828a89521ca182356b3c92f5bc7d2c3ba",
    "role": "student"
  },
  "cd01": {
    "salt": "00bf6a09c197acc659d1350d5a0de972",
    "hash": "3d135cd1fc00060ce18ccb1a8f46c2f2fce14e806589a8a6d595abd7784fcd68",
    "role": "teacher"
  },
  "cd02": {
    "salt": "d26e5f64ecd20782b6b29d5578ab88e7",
    "hash": "4d9f8c61aeb097472a71f06e4cb40dbb5877683684cdeda7efcc71ce5bb28c1d",
    "role": "teacher"
  },
  "cd03": {
    "salt": "1fc3847dbc3f4cde4f3e766a3070d0a7",
    "hash": "43a31c227f445d4b56178b749dd76dfbf4a2536cdd1dede7bb591f4f3ee9426b",
    "role": "teacher"
  },
  "cd04": {
    "salt": "a6dd43e66b5847a28e6bbdc1662c55e8",
    "hash": "ed1a6419768fae42a79b4d1c9b5b8ad1f98346e5096f05ecd3a0bfd86747d616",
    "role": "teacher"
  },
  "cd05": {
    "salt": "2cd555b4af3e0da12a4feb05103a074b",
    "hash": "21689b4688a0baa2c924a74c0895db1b7c896f8ab5123af5efad6d7011dcdb9f",
    "role": "teacher"
  }
};
  var SESSION_KEY = 'educool3-evadarea-magica-session-v1';
  var SESSION_MS = 8 * 60 * 60 * 1000;
  var active = null;
  var expiryTimer = null;
  // Folosit pentru utilizatorii necunoscuți, ca verificarea să dureze la fel.
  var NO_ACCOUNT = { salt: '00000000000000000000000000000000', hash: '' };

  // Se citește la fiecare pornire, ca ștergerile și resetările din admin să ajungă pe toate dispozitivele.
  function loadAccounts() {
    return global.fetch('accounts.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) { if (data && data.users) ACCOUNTS = data.users; })
      .catch(function () { /* Fără rețea sau deschis prin file://: rămâne lista de rezervă. */ });
  }
  function known(username) {
    return Object.prototype.hasOwnProperty.call(ACCOUNTS, username);
  }
  function valid(session) {
    return session && known(session.username) && Number.isFinite(session.expiresAt) &&
      session.expiresAt > Date.now() && session.expiresAt <= Date.now() + SESSION_MS;
  }
  function readSession() {
    try {
      var session = JSON.parse(sessionStorage.getItem(SESSION_KEY));
      if (valid(session)) return session;
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) { /* Stocarea poate fi blocată; login-ul funcționează în memorie. */ }
    return null;
  }
  function logout() {
    active = null;
    clearTimeout(expiryTimer);
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* mod privat */ }
    // Reîncărcarea oprește cronometrele, sunetul și toate evenimentele jocului.
    document.getElementById('app').hidden = true;
    document.getElementById('account-bar').hidden = true;
    document.getElementById('modal-layer').hidden = true;
    global.location.reload();
  }
  async function verify(username, password) {
    // Același calcul pentru un cont necunoscut: mesaj și durată similare.
    var account = known(username) ? ACCOUNTS[username] : NO_ACCOUNT;
    var key = await global.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    var bits = await global.crypto.subtle.deriveBits({
      name: 'PBKDF2', salt: new TextEncoder().encode(account.salt), iterations: 210000, hash: 'SHA-256'
    }, key, 256);
    var hash = Array.from(new Uint8Array(bits)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return known(username) && hash === account.hash;
  }
  function init(onLogin) {
    var form = document.getElementById('login-form');
    var username = document.getElementById('login-username');
    var password = document.getElementById('login-password');
    var error = document.getElementById('login-error');
    var button = document.getElementById('btn-login');
    var busy = false;
    var ready = loadAccounts();
    function enter(session) {
      active = session;
      // reset = marcajul ultimei resetări de progres cerute din admin (sau nimic).
      onLogin(session.username, ACCOUNTS[session.username].reset || '');
      password.value = '';
      document.getElementById('account-username').textContent = session.username;
      document.getElementById('login-wall').hidden = true;
      document.getElementById('account-bar').hidden = false;
      document.getElementById('app').hidden = false;
      expiryTimer = setTimeout(logout, Math.max(0, session.expiresAt - Date.now()));
      document.getElementById('btn-logout').focus();
      global.scrollTo(0, 0);
    }
    document.getElementById('btn-logout').addEventListener('click', logout);
    document.getElementById('login-show-password').addEventListener('change', function (event) {
      password.type = event.target.checked ? 'text' : 'password';
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && active && !valid(active)) logout();
    });
    global.addEventListener('pageshow', function () {
      if (active && !valid(active)) logout();
    });
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (busy) return;
      busy = true;
      button.disabled = true;
      button.textContent = 'Se verifică…';
      error.textContent = '';
      try {
        await ready;
        var name = username.value.trim().toLowerCase();
        if (!await verify(name, password.value)) {
          error.textContent = 'Utilizator sau parolă incorectă. Încearcă din nou.';
          password.value = '';
          password.focus();
          return;
        }
        var session = { username: name, expiresAt: Date.now() + SESSION_MS };
        try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e) { /* sesiune în memorie */ }
        enter(session);
      } catch (e) {
        error.textContent = 'Autentificarea nu este disponibilă. Deschide jocul prin HTTPS sau localhost și reîncarcă pagina.';
      } finally {
        busy = false;
        button.disabled = false;
        button.textContent = 'Intră în aventură →';
      }
    });
    ready.then(function () {
      var session = readSession();
      if (session) enter(session);
      else if (!form.contains(document.activeElement)) username.focus();
    });
  }
  global.Auth = { init: init };
})(window);
